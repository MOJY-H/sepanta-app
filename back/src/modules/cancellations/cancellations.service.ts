import { Types, type QueryFilter } from 'mongoose';
import type { z } from 'zod';
import { AppError } from '../../utils/AppError.js';
import { cancellationStatusLabels, messages } from '../../config/labels.js';
import { withTx } from '../../config/db.js';
import { escapeRegex, paginate } from '../../utils/http.js';
import { Booking } from '../bookings/booking.model.js';
import { computePenalty, daysUntil, penaltyPercentFor } from '../bookings/booking.logic.js';
import { loadBooking, loadOwnedBooking, notifyUser } from '../bookings/bookings.service.js';
import { Tour, TourDate } from '../tours/tour.model.js';
import { releaseSeats } from '../tours/seats.js';
import { syncTourFullStatus } from '../tours/tours.service.js';
import { User } from '../users/user.model.js';
import { Cancellation } from './cancellation.model.js';
import type { approveBody, createBody, listQuery } from './cancellations.schema.js';

type CancellationLean = {
  _id: Types.ObjectId; bookingId: Types.ObjectId; userId: Types.ObjectId; tourId: Types.ObjectId; requestedAt: Date; cancelledAt?: Date | null;
  reason: string; requestedBy: 'user' | 'admin' | 'tour_emergency'; status: 'under_review' | 'approved' | 'rejected';
  penaltyPercent: number; penaltyToman: number; requestedRefundToman: number; refundedToman: number; adminNote?: string | null;
};

async function serializeMany(rows: CancellationLean[]) {
  const [bookings, users, tours] = await Promise.all([
    Booking.find({ _id: { $in: rows.map((r) => r.bookingId) } }).select('code').lean(),
    User.find({ _id: { $in: rows.map((r) => r.userId) } }).select('fullName phone').lean(),
    Tour.find({ _id: { $in: rows.map((r) => r.tourId) } }).select('title code').lean(),
  ]);
  const bMap = new Map(bookings.map((b) => [b._id.toString(), b]));
  const uMap = new Map(users.map((u) => [u._id.toString(), u]));
  const tMap = new Map(tours.map((t) => [t._id.toString(), t]));
  return rows.map((r) => ({
    id: r._id.toString(),
    bookingId: r.bookingId.toString(),
    bookingCode: bMap.get(r.bookingId.toString())?.code ?? null,
    passenger: uMap.get(r.userId.toString())?.fullName ?? null,
    passengerPhone: uMap.get(r.userId.toString())?.phone ?? null,
    tour: tMap.get(r.tourId.toString())?.title ?? null,
    requestedAt: r.requestedAt,
    cancelledAt: r.cancelledAt ?? null,
    reason: r.reason,
    requestedBy: r.requestedBy,
    status: r.status,
    statusLabel: cancellationStatusLabels[r.status],
    penaltyPercent: r.penaltyPercent,
    penaltyToman: r.penaltyToman,
    requestedRefundToman: r.requestedRefundToman,
    refundedToman: r.refundedToman,
    adminNote: r.adminNote ?? null,
  }));
}

async function suggested(bookingId: string) {
  const booking = await loadBooking(bookingId);
  if (booking.status === 'cancelled') throw AppError.badRequest('CANCELLATION_NOT_ALLOWED', messages.cancellationNotAllowed);
  if (await Cancellation.exists({ bookingId, status: 'under_review' })) throw AppError.conflict('CANCELLATION_EXISTS', messages.cancellationExists);
  const date = await TourDate.findById(booking.tourDateId).lean();
  const penaltyPercent = date ? penaltyPercentFor(daysUntil(date.departureDate)) : 100;
  return { booking, penaltyPercent };
}

async function create(bookingId: string, reason: string, requestedBy: 'user' | 'admin', penaltyOverride?: number) {
  const { booking, penaltyPercent } = await suggested(bookingId);
  const percent = penaltyOverride ?? penaltyPercent;
  const { penaltyToman, refundToman } = computePenalty(booking.paidToman, percent);
  const doc = await Cancellation.create({
    bookingId: booking._id, userId: booking.userId, tourId: booking.tourId, reason, requestedBy,
    penaltyPercent: percent, penaltyToman, requestedRefundToman: refundToman,
  });
  return (await serializeMany([doc.toObject() as CancellationLean]))[0]!;
}

export async function requestCancellation(userId: string, bookingId: string, reason: string) {
  await loadOwnedBooking(bookingId, userId);
  return create(bookingId, reason, 'user');
}

export const adminCreateCancellation = (input: z.infer<typeof createBody>) => create(input.bookingId, input.reason, 'admin', input.penaltyPercent);

export async function listCancellations(q: z.infer<typeof listQuery>) {
  const filter: QueryFilter<CancellationLean> = {};
  if (q.status) filter.status = q.status;
  if (q.q) {
    const rx = new RegExp(escapeRegex(q.q), 'i');
    const [bookings, users] = await Promise.all([Booking.find({ code: rx }).select('_id').lean(), User.find({ $or: [{ fullName: rx }, { phone: rx }] }).select('_id').lean()]);
    filter.$or = [{ bookingId: { $in: bookings.map((b) => b._id) } }, { userId: { $in: users.map((u) => u._id) } }];
  }
  const p = paginate(q);
  const [rows, total] = await Promise.all([
    Cancellation.find(filter).sort({ requestedAt: -1 }).skip(p.skip).limit(p.limit).lean<CancellationLean[]>(),
    Cancellation.countDocuments(filter),
  ]);
  return { items: await serializeMany(rows), p, total };
}

async function loadOne(id: string): Promise<CancellationLean> {
  const row = await Cancellation.findById(id).lean<CancellationLean>();
  if (!row) throw AppError.notFound('CANCELLATION_NOT_FOUND', messages.notFound);
  return row;
}

export async function getCancellation(id: string) {
  return (await serializeMany([await loadOne(id)]))[0]!;
}

export async function approveCancellation(id: string, input: z.infer<typeof approveBody>) {
  const row = await loadOne(id);
  if (row.status !== 'under_review') throw AppError.conflict('ALREADY_DECIDED', messages.alreadyDecided);
  const booking = await loadBooking(row.bookingId.toString());
  if (booking.status === 'cancelled') throw AppError.badRequest('CANCELLATION_NOT_ALLOWED', messages.cancellationNotAllowed);

  const percent = input.penaltyPercent ?? row.penaltyPercent;
  const { penaltyToman, refundToman } = computePenalty(booking.paidToman, percent);
  await withTx(async (session) => {
    const opts = session ? { session } : {};
    const updated = await Cancellation.updateOne(
      { _id: id, status: 'under_review' },
      { status: 'approved', cancelledAt: new Date(), penaltyPercent: percent, penaltyToman, requestedRefundToman: refundToman, refundedToman: refundToman, ...(input.adminNote ? { adminNote: input.adminNote } : {}) },
      opts,
    );
    if (updated.modifiedCount !== 1) throw AppError.conflict('ALREADY_DECIDED', messages.alreadyDecided);
    const previous = await Booking.findOneAndUpdate({ _id: booking._id, status: { $ne: 'cancelled' } }, { status: 'cancelled' }, { new: false, ...opts });
    if (!previous) throw AppError.badRequest('CANCELLATION_NOT_ALLOWED', messages.cancellationNotAllowed);
    // Seats are held only after approval (awaiting_payment / completed).
    if (previous.status !== 'pending_review') await releaseSeats(previous.tourDateId, previous.passengerCount, session);
  });
  await syncTourFullStatus(booking.tourId);
  await notifyUser(booking.userId, messages.smsCancellation(booking.code, cancellationStatusLabels.approved));
  return getCancellation(id);
}

export async function rejectCancellation(id: string, note: string) {
  const row = await Cancellation.findOneAndUpdate({ _id: id, status: 'under_review' }, { status: 'rejected', adminNote: note }, { returnDocument: 'after' }).lean<CancellationLean>();
  if (!row) {
    await loadOne(id);
    throw AppError.conflict('ALREADY_DECIDED', messages.alreadyDecided);
  }
  const booking = await Booking.findById(row.bookingId).select('code userId').lean();
  if (booking) await notifyUser(booking.userId, messages.smsCancellation(booking.code, cancellationStatusLabels.rejected));
  return getCancellation(id);
}

// Emergency cancel: cancels a date (or every date of the tour) and all its bookings with no penalty.
export async function emergencyCancelTour(tourId: string, reason: string, tourDateId?: string) {
  const tour = await Tour.findOne({ _id: tourId, isDeleted: false });
  if (!tour) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  const dateFilter = { tourId: tour._id, isCancelled: false, ...(tourDateId ? { _id: tourDateId } : {}) };
  const dates = await TourDate.find(dateFilter).select('_id').lean();
  if (tourDateId && dates.length === 0) throw AppError.notFound('DATE_NOT_FOUND', messages.notFound);
  const dateIds = dates.map((d) => d._id);

  const cancelled = await withTx(async (session) => {
    const opts = session ? { session } : {};
    await TourDate.updateMany({ _id: { $in: dateIds } }, { isCancelled: true }, opts);
    if (!tourDateId) await Tour.updateOne({ _id: tour._id }, { status: 'inactive' }, opts);
    const bookings = await Booking.find({ tourDateId: { $in: dateIds }, status: { $ne: 'cancelled' } }, null, opts).lean();
    if (bookings.length > 0) {
      const now = new Date();
      await Cancellation.insertMany(
        bookings.map((b) => ({
          bookingId: b._id, userId: b.userId, tourId: b.tourId, reason, requestedBy: 'tour_emergency', status: 'approved',
          requestedAt: now, cancelledAt: now, penaltyPercent: 0, penaltyToman: 0, requestedRefundToman: b.paidToman, refundedToman: b.paidToman,
        })),
        opts,
      );
      await Booking.updateMany({ _id: { $in: bookings.map((b) => b._id) } }, { status: 'cancelled' }, opts);
    }
    return bookings;
  });

  await Promise.all(cancelled.map((b) => notifyUser(b.userId, messages.smsEmergency(b.code))));
  await syncTourFullStatus(tour._id);
  return { cancelledBookings: cancelled.length, cancelledDates: dateIds.length };
}
