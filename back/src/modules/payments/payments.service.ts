import { Types, type ClientSession } from 'mongoose';
import type { z } from 'zod';
import { AppError } from '../../utils/AppError.js';
import { messages, paymentRecordStatusLabels } from '../../config/labels.js';
import { withTx } from '../../config/db.js';
import { Booking } from '../bookings/booking.model.js';
import { allocateSchedule, paymentStatusFor } from '../bookings/booking.logic.js';
import { loadOwnedBooking, loadBooking, notifyUser, serializeBooking } from '../bookings/bookings.service.js';
import { issueTicket } from '../bookings/ticket.service.js';
import { Payment } from './payment.model.js';
import type { adminPaymentBody } from './payments.schema.js';

export function serializePayment(p: { _id: Types.ObjectId; bookingId: Types.ObjectId; amountToman: number; description: string; method: string; stageId?: string | null; trackingCode?: string | null; paidAt: Date; status: 'pending' | 'confirmed' | 'rejected'; adminNote?: string | null }) {
  return {
    id: p._id.toString(),
    bookingId: p.bookingId.toString(),
    amountToman: p.amountToman,
    description: p.description,
    method: p.method,
    stageId: p.stageId ?? null,
    trackingCode: p.trackingCode ?? null,
    paidAt: p.paidAt,
    status: p.status,
    statusLabel: paymentRecordStatusLabels[p.status],
    adminNote: p.adminNote ?? null,
  };
}

// Adds a confirmed amount to a booking with one guarded update, so totals can never exceed the booking total.
async function applyConfirmedPayment(bookingId: Types.ObjectId | string, amount: number, paidAt: Date, session: ClientSession | undefined) {
  const updated = await Booking.findOneAndUpdate(
    { _id: bookingId, status: { $in: ['approved', 'awaiting_payment'] }, $expr: { $lte: [{ $add: ['$paidToman', amount] }, '$totalToman'] } },
    { $inc: { paidToman: amount } },
    { returnDocument: 'after', ...(session ? { session } : {}) },
  );
  if (!updated) {
    const b = await Booking.findById(bookingId).select('status').lean();
    if (!b) throw AppError.notFound('BOOKING_NOT_FOUND', messages.notFound);
    if (b.status !== 'approved' && b.status !== 'awaiting_payment') throw AppError.badRequest('PAYMENT_NOT_ALLOWED', messages.paymentNotAllowed);
    throw AppError.badRequest('PAYMENT_EXCEEDS', messages.paymentExceeds);
  }
  updated.paymentStatus = paymentStatusFor(updated.paidToman, updated.totalToman);
  updated.set('paymentSchedule', allocateSchedule(updated.paymentSchedule.map((s) => s.toObject()), updated.paidToman, paidAt));
  const completed = updated.paidToman >= updated.totalToman;
  if (completed) updated.status = 'completed';
  await updated.save(session ? { session } : {});
  return { booking: updated, completed };
}

async function afterConfirmed(booking: { id: string; code: string; userId: Types.ObjectId }, completed: boolean): Promise<void> {
  if (completed) await issueTicket(booking.id);
  await notifyUser(booking.userId, messages.smsPaymentConfirmed(booking.code));
}

// Admin records a payment ("ثبت پرداخت"); it is confirmed immediately.
export async function adminRecordPayment(adminId: string, bookingId: string, input: z.infer<typeof adminPaymentBody>) {
  const existing = await loadBooking(bookingId);
  const paidAt = input.paidAt ?? new Date();
  const { payment, booking, completed } = await withTx(async (session) => {
    const applied = await applyConfirmedPayment(bookingId, input.amountToman, paidAt, session);
    const [created] = await Payment.create(
      [{
        bookingId,
        userId: existing.userId,
        tourId: existing.tourId,
        amountToman: input.amountToman,
        method: input.method,
        trackingCode: input.reference,
        stageId: input.stageId,
        paidAt,
        status: 'confirmed',
        recordedBy: adminId,
      }],
      session ? { session } : {},
    );
    return { payment: created!, booking: applied.booking, completed: applied.completed };
  });
  await afterConfirmed({ id: booking.id as string, code: booking.code, userId: booking.userId }, completed);
  return { payment: serializePayment(payment.toObject()), booking: await serializeBooking(await loadBooking(bookingId)) };
}

// User submits a payment stage with the tracking code; the admin must confirm it.
export async function submitUserPayment(userId: string, bookingId: string, input: { stageId: string; trackingCode: string }) {
  const b = await loadOwnedBooking(bookingId, userId);
  if (b.status !== 'awaiting_payment') throw AppError.badRequest('PAYMENT_NOT_ALLOWED', messages.paymentNotAllowed);
  const stage = b.paymentSchedule.find((s) => s.stageId === input.stageId);
  if (!stage || stage.status === 'paid') throw AppError.badRequest('PAYMENT_NOT_ALLOWED', messages.paymentNotAllowed);
  if (await Payment.exists({ bookingId, stageId: input.stageId, status: 'pending' })) throw AppError.conflict('PAYMENT_PENDING', messages.paymentPending);

  const payment = await Payment.create({
    bookingId,
    userId,
    tourId: b.tourId,
    amountToman: Math.max(1, Math.min(stage.amountToman, b.totalToman - b.paidToman)),
    stageId: input.stageId,
    method: 'card_to_card',
    trackingCode: input.trackingCode,
    paidAt: new Date(),
    status: 'pending',
  });
  return serializePayment(payment.toObject());
}

export async function confirmPayment(adminId: string, paymentId: string) {
  const result = await withTx(async (session) => {
    const payment = await Payment.findOneAndUpdate(
      { _id: paymentId, status: 'pending' },
      { status: 'confirmed', recordedBy: adminId },
      { returnDocument: 'after', ...(session ? { session } : {}) },
    );
    if (!payment) {
      if (!(await Payment.exists({ _id: paymentId }))) throw AppError.notFound('PAYMENT_NOT_FOUND', messages.notFound);
      throw AppError.conflict('ALREADY_DECIDED', messages.alreadyDecided);
    }
    try {
      const applied = await applyConfirmedPayment(payment.bookingId, payment.amountToman, payment.paidAt, session);
      return { payment, ...applied };
    } catch (err) {
      // Without transaction support the status change is not rolled back automatically.
      if (!session) await Payment.updateOne({ _id: paymentId }, { status: 'pending', $unset: { recordedBy: 1 } });
      throw err;
    }
  });
  await afterConfirmed({ id: result.booking.id as string, code: result.booking.code, userId: result.booking.userId }, result.completed);
  return serializePayment(result.payment.toObject());
}

export async function rejectPayment(adminId: string, paymentId: string, note: string) {
  const payment = await Payment.findOneAndUpdate({ _id: paymentId, status: 'pending' }, { status: 'rejected', adminNote: note, recordedBy: adminId }, { returnDocument: 'after' });
  if (!payment) {
    if (!(await Payment.exists({ _id: paymentId }))) throw AppError.notFound('PAYMENT_NOT_FOUND', messages.notFound);
    throw AppError.conflict('ALREADY_DECIDED', messages.alreadyDecided);
  }
  const booking = await Booking.findById(payment.bookingId).select('code userId').lean();
  if (booking) await notifyUser(booking.userId, messages.smsPaymentRejected(booking.code));
  return serializePayment(payment.toObject());
}
