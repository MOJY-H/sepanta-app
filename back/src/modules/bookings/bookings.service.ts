import { randomUUID } from 'node:crypto';
import { Types, type QueryFilter } from 'mongoose';
import type { z } from 'zod';
import { AppError } from '../../utils/AppError.js';
import { bookingSteps, bookingStatusLabels, messages, paymentRecordStatusLabels, paymentStatusLabels, stageStatusLabels, tourTypeLabels } from '../../config/labels.js';
import { nextSeq } from '../../utils/counter.js';
import { escapeRegex, paginate } from '../../utils/http.js';
import { toJalali } from '../../utils/jalali.js';
import { buildInvoicePdf } from '../../utils/pdf.js';
import { enqueueSms } from '../../jobs/sms.queue.js';
import { Tour, TourDate } from '../tours/tour.model.js';
import { durationLabel, syncTourFullStatus } from '../tours/tours.service.js';
import { releaseSeats, reserveSeats } from '../tours/seats.js';
import { Payment } from '../payments/payment.model.js';
import { Cancellation } from '../cancellations/cancellation.model.js';
import { User } from '../users/user.model.js';
import { Booking, type BookingDoc } from './booking.model.js';
import { allocateSchedule, computeDueDate, computePenalty, daysUntil, effectiveStageStatus, paymentStatusFor, penaltyPercentFor } from './booking.logic.js';
import { issueTicket, serviceLabel } from './ticket.service.js';
import type { adminBookingsQuery, createBookingBody, editBookingBody } from './bookings.schema.js';

export type BookingLean = BookingDoc & { _id: Types.ObjectId; createdAt: Date; updatedAt: Date };

export async function loadBooking(id: string): Promise<BookingLean> {
  const b = await Booking.findById(id).lean<BookingLean>();
  if (!b) throw AppError.notFound('BOOKING_NOT_FOUND', messages.notFound);
  return b;
}

export async function loadOwnedBooking(id: string, userId: string): Promise<BookingLean> {
  const b = await loadBooking(id);
  if (b.userId.toString() !== userId) throw AppError.notFound('BOOKING_NOT_FOUND', messages.notFound);
  return b;
}

export async function nextBookingCode(): Promise<string> {
  const year = toJalali(new Date()).year;
  return `TR-${year}-${String(await nextSeq(`booking-${year}`)).padStart(4, '0')}`;
}

export async function notifyUser(userId: Types.ObjectId | string, text: string): Promise<void> {
  const user = await User.findById(userId).select('phone').lean();
  if (user) await enqueueSms(user.phone, text);
}

// ---------- serialization ----------

function steps(status: BookingDoc['status']) {
  if (status === 'cancelled') return { cancelled: true, steps: bookingSteps.map((s) => ({ ...s, state: 'upcoming' as const })) };
  const index = { pending_review: 0, approved: 1, awaiting_payment: 2, completed: 3 }[status];
  return {
    cancelled: false,
    steps: bookingSteps.map((s, i) => ({
      ...s,
      state: status === 'completed' || i < index ? ('done' as const) : i === index ? ('current' as const) : ('upcoming' as const),
    })),
  };
}

async function context(bookings: BookingLean[]) {
  const ids = bookings.map((b) => b._id);
  const [tours, dates, payments, cancellations] = await Promise.all([
    Tour.find({ _id: { $in: bookings.map((b) => b.tourId) } }).lean(),
    TourDate.find({ _id: { $in: bookings.map((b) => b.tourDateId) } }).lean(),
    Payment.find({ bookingId: { $in: ids } }).sort({ paidAt: 1 }).lean(),
    Cancellation.find({ bookingId: { $in: ids } }).sort({ createdAt: -1 }).lean(),
  ]);
  return {
    tours: new Map(tours.map((t) => [t._id.toString(), t])),
    dates: new Map(dates.map((d) => [d._id.toString(), d])),
    payments,
    cancellations,
  };
}

type Ctx = Awaited<ReturnType<typeof context>>;

function serialize(b: BookingLean, ctx: Ctx) {
  const id = b._id.toString();
  const tour = ctx.tours.get(b.tourId.toString());
  const date = ctx.dates.get(b.tourDateId.toString());
  const payments = ctx.payments.filter((p) => p.bookingId.toString() === id);
  const cancellation = ctx.cancellations.find((c) => c.bookingId.toString() === id);
  const departure = date?.departureDate;
  const penaltyPercent = departure ? penaltyPercentFor(daysUntil(departure)) : 100;
  const preview = computePenalty(b.paidToman, penaltyPercent);
  const pendingStageIds = new Set(payments.filter((p) => p.status === 'pending').map((p) => p.stageId));
  return {
    id,
    code: b.code,
    status: b.status,
    statusLabel: bookingStatusLabels[b.status],
    ...steps(b.status),
    awaitingPaymentConfirmation: pendingStageIds.size > 0,
    tour: tour && {
      id: tour._id.toString(),
      slug: tour.slug,
      code: tour.code,
      title: tour.title,
      shortDescription: tour.shortDescription,
      coverImage: tour.coverImage ?? null,
      type: tour.type,
      typeLabel: tourTypeLabels[tour.type],
      origin: tour.origin,
      destination: tour.destination,
      durationLabel: durationLabel(tour.durationDays, tour.durationNights),
    },
    tourDate: date && { id: date._id.toString(), departureDate: date.departureDate, returnDate: date.returnDate },
    passengerCount: b.passengerCount,
    passengers: b.passengers,
    origin: b.origin ?? null,
    services: b.services,
    serviceLabels: b.services.map(serviceLabel),
    payment: {
      totalToman: b.totalToman,
      paidToman: b.paidToman,
      remainingToman: b.totalToman - b.paidToman,
      paymentStatus: b.paymentStatus,
      paymentStatusLabel: paymentStatusLabels[b.paymentStatus],
      stages: b.paymentSchedule.map((s) => {
        const status = effectiveStageStatus(s);
        return {
          stageId: s.stageId,
          title: s.title,
          amountToman: s.amountToman,
          dueDate: s.dueDate ?? null,
          status,
          statusLabel: stageStatusLabels[status],
          paidAt: s.paidAt ?? null,
          trackingCode: s.trackingCode ?? null,
          hasPendingPayment: pendingStageIds.has(s.stageId),
        };
      }),
      payments: payments.map((p) => ({
        id: p._id.toString(),
        stageId: p.stageId ?? null,
        amountToman: p.amountToman,
        description: p.description,
        method: p.method,
        trackingCode: p.trackingCode ?? null,
        paidAt: p.paidAt,
        status: p.status,
        statusLabel: paymentRecordStatusLabels[p.status],
        adminNote: p.adminNote ?? null,
      })),
    },
    cancellation: cancellation && {
      id: cancellation._id.toString(),
      status: cancellation.status,
      requestedAt: cancellation.requestedAt,
      refundedToman: cancellation.refundedToman,
    },
    cancellationPreview:
      b.status === 'cancelled' || !departure ? null : { penaltyPercent, penaltyToman: preview.penaltyToman, refundToman: preview.refundToman },
    termsAccepted: b.termsAccepted,
    adminNote: b.adminNote ?? null,
    approvedAt: b.approvedAt ?? null,
    createdAt: b.createdAt,
  };
}

export async function serializeBookings(bookings: BookingLean[]) {
  const ctx = await context(bookings);
  return bookings.map((b) => serialize(b, ctx));
}

export async function serializeBooking(b: BookingLean) {
  const [item] = await serializeBookings([b]);
  return item as NonNullable<typeof item>;
}

// ---------- user flow ----------

export async function createBooking(userId: string, input: z.infer<typeof createBookingBody>) {
  const date = await TourDate.findById(input.tourDateId).lean();
  const tour = date ? await Tour.findOne({ _id: date.tourId, isDeleted: false }).lean() : null;
  if (!date || !tour || date.isCancelled || date.departureDate.getTime() <= Date.now() || tour.status !== 'active') {
    throw AppError.badRequest('TOUR_UNAVAILABLE', messages.tourUnavailable);
  }
  if (date.seatsLeft < input.passengerCount) throw AppError.conflict('SEATS_UNAVAILABLE', messages.seatsUnavailable);

  const totalToman = tour.pricePerPersonToman * input.passengerCount;
  const booking = await Booking.create({
    code: await nextBookingCode(),
    userId,
    tourId: tour._id,
    tourDateId: date._id,
    passengerCount: input.passengerCount,
    passengers: input.passengers,
    paymentSchedule: [{ stageId: randomUUID(), title: 'پرداخت نهایی', amountToman: totalToman, status: 'pending' }],
    origin: tour.origin,
    services: tour.services,
    totalToman,
    paidToman: 0,
    paymentStatus: 'unpaid',
    status: 'pending_review',
    termsAccepted: true,
  });
  return serializeBooking(await loadBooking(booking.id as string));
}

export async function listMyBookings(userId: string, q: { page: number; limit: number }) {
  const p = paginate(q);
  const filter = { userId: new Types.ObjectId(userId) };
  const [rows, total] = await Promise.all([
    Booking.find(filter).sort({ createdAt: -1 }).skip(p.skip).limit(p.limit).lean<BookingLean[]>(),
    Booking.countDocuments(filter),
  ]);
  return { items: await serializeBookings(rows), p, total };
}

// ---------- admin ----------

export async function adminListBookings(q: z.infer<typeof adminBookingsQuery>) {
  const filter: QueryFilter<BookingDoc> = {};
  if (q.status) filter.status = q.status;
  if (q.paymentStatus) filter.paymentStatus = q.paymentStatus;
  if (q.tourId) filter.tourId = q.tourId;
  if (q.from || q.to) filter.createdAt = { ...(q.from ? { $gte: q.from } : {}), ...(q.to ? { $lte: q.to } : {}) };
  if (q.q) {
    const rx = new RegExp(escapeRegex(q.q), 'i');
    const users = await User.find({ $or: [{ fullName: rx }, { phone: rx }] }).select('_id').lean();
    filter.$or = [{ code: rx }, { 'passengers.fullName': rx }, { userId: { $in: users.map((u) => u._id) } }];
  }
  const p = paginate(q);
  const [rows, total] = await Promise.all([
    Booking.find(filter).sort({ createdAt: -1 }).skip(p.skip).limit(p.limit).lean<BookingLean[]>(),
    Booking.countDocuments(filter),
  ]);
  const [items, users] = await Promise.all([serializeBookings(rows), User.find({ _id: { $in: rows.map((r) => r.userId) } }).select('fullName phone').lean()]);
  const byId = new Map(users.map((u) => [u._id.toString(), u]));
  return {
    items: items.map((it, i) => {
      const u = byId.get((rows[i] as BookingLean).userId.toString());
      return { ...it, user: u ? { id: u._id.toString(), fullName: u.fullName, phone: u.phone } : null };
    }),
    p,
    total,
  };
}

export async function userBookingCounts(userId: Types.ObjectId | string) {
  const rows = await Booking.aggregate<{ _id: string; n: number }>([
    { $match: { userId: new Types.ObjectId(userId) } },
    { $group: { _id: '$status', n: { $sum: 1 } } },
  ]);
  const n = (...s: string[]) => rows.filter((r) => s.includes(r._id)).reduce((a, r) => a + r.n, 0);
  return {
    total: n('pending_review', 'approved', 'awaiting_payment', 'completed', 'cancelled'),
    new: n('pending_review'),
    confirmed: n('approved', 'awaiting_payment', 'completed'),
    cancelled: n('cancelled'),
  };
}

export async function adminGetBooking(id: string) {
  const b = await loadBooking(id);
  const [detail, user, counts] = await Promise.all([serializeBooking(b), User.findById(b.userId).lean(), userBookingCounts(b.userId)]);
  return {
    ...detail,
    passengerInfo: {
      fullName: user?.fullName ?? null,
      phone: user?.phone ?? null,
      email: user?.email ?? null,
      // National ID is asked per passenger at booking (D12).
      nationalId: b.passengers[0]?.nationalId ?? null,
    },
    userReservationCounts: counts,
    financial: detail.payment,
  };
}

export async function approveBooking(id: string) {
  const now = new Date();
  const b = await Booking.findOneAndUpdate({ _id: id, status: 'pending_review' }, { status: 'awaiting_payment', approvedAt: now }, { returnDocument: 'after' });
  if (!b) {
    await loadBooking(id);
    throw AppError.conflict('ALREADY_DECIDED', messages.alreadyDecided);
  }
  if (!(await reserveSeats(b.tourDateId, b.passengerCount))) {
    await Booking.updateOne({ _id: id }, { status: 'pending_review', $unset: { approvedAt: 1 } });
    throw AppError.conflict('SEATS_UNAVAILABLE', messages.seatsUnavailable);
  }
  const date = await TourDate.findById(b.tourDateId).lean();
  if (date) {
    const due = computeDueDate(date.departureDate, now);
    b.paymentSchedule.forEach((s) => {
      if (!s.dueDate) s.dueDate = due;
    });
    await b.save();
  }
  await syncTourFullStatus(b.tourId);
  await notifyUser(b.userId, messages.smsApproved(b.code));
  return serializeBooking(await loadBooking(id));
}

export async function editBooking(id: string, input: z.infer<typeof editBookingBody>) {
  const b = await Booking.findById(id);
  if (!b) throw AppError.notFound('BOOKING_NOT_FOUND', messages.notFound);
  if (b.status === 'cancelled') throw AppError.badRequest('BOOKING_NOT_EDITABLE', messages.bookingNotEditable);

  const oldCount = b.passengerCount;
  const oldDateId = b.tourDateId.toString();
  const newCount = input.passengerCount ?? input.passengers?.length ?? oldCount;
  const newDateId = input.tourDateId ?? oldDateId;
  const passengers = input.passengers ?? b.passengers;
  if (passengers.length !== newCount) throw AppError.badRequest('VALIDATION_ERROR', 'تعداد مسافران با اطلاعات واردشده برابر نیست');

  const countChanged = newCount !== oldCount;
  const dateChanged = newDateId !== oldDateId;
  if ((countChanged || dateChanged || input.paymentSchedule) && b.status === 'completed') {
    throw AppError.badRequest('BOOKING_NOT_EDITABLE', messages.bookingNotEditable);
  }

  if (dateChanged) {
    const date = await TourDate.findOne({ _id: newDateId, tourId: b.tourId, isCancelled: false });
    if (!date) throw AppError.badRequest('TOUR_UNAVAILABLE', messages.tourUnavailable);
  }

  const oldTotal = b.totalToman;
  const totalToman = Math.round((oldTotal / oldCount) * newCount);
  if (totalToman < b.paidToman) throw AppError.badRequest('TOTAL_BELOW_PAID', messages.totalBelowPaid);

  if (input.paymentSchedule) {
    if (input.paymentSchedule.reduce((a, s) => a + s.amountToman, 0) !== totalToman) {
      throw AppError.badRequest('SCHEDULE_MISMATCH', messages.scheduleMismatch);
    }
  } else if (totalToman !== oldTotal && b.paidToman > 0) {
    throw AppError.badRequest('SCHEDULE_MISMATCH', messages.scheduleMismatch);
  }

  // Seats are held only after approval, so they move only for awaiting_payment bookings.
  if (b.status === 'awaiting_payment' && (countChanged || dateChanged)) {
    if (!dateChanged) {
      if (newCount > oldCount && !(await reserveSeats(newDateId, newCount - oldCount))) throw AppError.conflict('SEATS_UNAVAILABLE', messages.seatsUnavailable);
      if (newCount < oldCount) await releaseSeats(newDateId, oldCount - newCount);
    } else {
      if (!(await reserveSeats(newDateId, newCount))) throw AppError.conflict('SEATS_UNAVAILABLE', messages.seatsUnavailable);
      await releaseSeats(oldDateId, oldCount);
    }
  } else if (b.status === 'pending_review' && (countChanged || dateChanged)) {
    const date = await TourDate.findById(newDateId).lean();
    if (!date || date.seatsLeft < newCount) throw AppError.conflict('SEATS_UNAVAILABLE', messages.seatsUnavailable);
  }

  b.passengers.splice(0, b.passengers.length, ...passengers);
  b.passengerCount = newCount;
  b.tourDateId = new Types.ObjectId(newDateId);
  b.totalToman = totalToman;
  if (input.adminNote !== undefined) b.adminNote = input.adminNote;

  if (input.paymentSchedule) {
    const stages = input.paymentSchedule.map((s) => ({
      stageId: s.stageId ?? randomUUID(),
      title: s.title,
      amountToman: s.amountToman,
      dueDate: s.dueDate,
      status: 'pending' as const,
    }));
    b.set('paymentSchedule', allocateSchedule(stages, b.paidToman, new Date()));
  } else if (totalToman !== oldTotal) {
    const first = b.paymentSchedule[0];
    b.set('paymentSchedule', [{ stageId: first?.stageId ?? randomUUID(), title: first?.title ?? 'پرداخت نهایی', amountToman: totalToman, dueDate: first?.dueDate, status: 'pending' }]);
  }

  b.paymentStatus = paymentStatusFor(b.paidToman, totalToman);
  const becameComplete = b.status === 'awaiting_payment' && totalToman > 0 && b.paidToman >= totalToman;
  if (becameComplete) b.status = 'completed';
  await b.save();

  if (becameComplete) await issueTicket(id);
  await syncTourFullStatus(b.tourId);
  return serializeBooking(await loadBooking(id));
}

export async function buildInvoice(id: string): Promise<{ filename: string; pdf: Buffer }> {
  const b = await loadBooking(id);
  const [user, tour, date, payments] = await Promise.all([
    User.findById(b.userId).lean(),
    Tour.findById(b.tourId).lean(),
    TourDate.findById(b.tourDateId).lean(),
    Payment.find({ bookingId: b._id, status: 'confirmed' }).sort({ paidAt: 1 }).lean(),
  ]);
  if (!tour || !date) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  const pdf = await buildInvoicePdf({
    bookingCode: b.code,
    passengerName: user?.fullName ?? b.passengers[0]?.fullName ?? '',
    phone: user?.phone ?? '',
    tourTitle: tour.title,
    departureDate: date.departureDate,
    passengerCount: b.passengerCount,
    pricePerPerson: Math.round(b.totalToman / b.passengerCount),
    totalToman: b.totalToman,
    paidToman: b.paidToman,
    payments: payments.map((p) => ({ date: p.paidAt, amountToman: p.amountToman, description: p.description, method: p.method })),
  });
  return { filename: `invoice-${b.code}.pdf`, pdf };
}
