import { Types, type QueryFilter } from 'mongoose';
import type { z } from 'zod';
import { AppError } from '../../utils/AppError.js';
import { bookingStatusLabels, messages, paymentRecordStatusLabels } from '../../config/labels.js';
import { escapeRegex, paginate } from '../../utils/http.js';
import { jalaliMonthLength, jalaliMonthRange, jalaliYearRange, toJalali } from '../../utils/jalali.js';
import { Booking } from '../bookings/booking.model.js';
import { serializeBookings, userBookingCounts, type BookingLean } from '../bookings/bookings.service.js';
import { Payment } from '../payments/payment.model.js';
import { Tour } from '../tours/tour.model.js';
import { User, type UserDoc } from '../users/user.model.js';
import { serializeUser } from '../users/users.service.js';
import type { financeQuery, usersQuery } from './admin.schema.js';

export async function getStats() {
  const [revenue, activeTours, completedBookings, registeredUsers] = await Promise.all([
    Payment.aggregate<{ total: number }>([{ $match: { status: 'confirmed' } }, { $group: { _id: null, total: { $sum: '$amountToman' } } }]),
    Tour.countDocuments({ status: 'active', isDeleted: false }),
    Booking.countDocuments({ status: 'completed' }),
    User.countDocuments({ role: 'user' }),
  ]);
  return { totalRevenueToman: revenue[0]?.total ?? 0, activeTours, completedBookings, registeredUsers };
}

export async function getFinance(q: z.infer<typeof financeQuery>) {
  const now = toJalali(new Date());
  const year = q.year ?? now.year;
  const month = q.month ?? now.month;
  const monthRange = jalaliMonthRange(year, month);
  const yearRange = jalaliYearRange(year);

  const confirmed = (range: { from: Date; to: Date }) => ({ status: 'confirmed' as const, paidAt: { $gte: range.from, $lt: range.to } });
  const [yearPayments, latest] = await Promise.all([
    Payment.find(confirmed(yearRange)).select('amountToman paidAt tourId').lean(),
    Payment.find(confirmed(monthRange)).sort({ paidAt: -1 }).limit(10).lean(),
  ]);
  const inMonth = yearPayments.filter((p) => p.paidAt >= monthRange.from && p.paidAt < monthRange.to);

  const perDay = Array.from({ length: jalaliMonthLength(year, month) }, (_, i) => ({ day: i + 1, totalToman: 0 }));
  const perMonth = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, totalToman: 0 }));
  for (const p of yearPayments) {
    const j = toJalali(p.paidAt);
    (perMonth[j.month - 1] as { totalToman: number }).totalToman += p.amountToman;
  }
  for (const p of inMonth) {
    const day = perDay[toJalali(p.paidAt).day - 1];
    if (day) day.totalToman += p.amountToman;
  }

  const tours = await Tour.find({ _id: { $in: latest.map((p) => p.tourId) } }).select('title').lean();
  const titles = new Map(tours.map((t) => [t._id.toString(), t.title]));
  return {
    year,
    month,
    tourCount: new Set(inMonth.map((p) => p.tourId.toString())).size, // TODO(figma): confirm what "تعداد تور" counts
    transactionCount: inMonth.length,
    totalIncomeToman: inMonth.reduce((a, p) => a + p.amountToman, 0),
    latestTransactions: latest.map((p, i) => ({
      row: i + 1,
      id: p._id.toString(),
      date: p.paidAt,
      title: titles.get(p.tourId.toString()) ?? null,
      description: p.description,
      amountToman: p.amountToman,
      status: p.status,
      statusLabel: paymentRecordStatusLabels[p.status],
    })),
    salesChart: { perDay, perMonth },
  };
}

type UserLean = UserDoc & { _id: Types.ObjectId };

export async function listUsers(q: z.infer<typeof usersQuery>) {
  const filter: QueryFilter<UserDoc> = { role: 'user' };
  if (q.q) {
    const rx = new RegExp(escapeRegex(q.q), 'i');
    filter.$or = [{ fullName: rx }, { phone: rx }];
  }
  const p = paginate(q);
  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(p.skip).limit(p.limit).lean<UserLean[]>(),
    User.countDocuments(filter),
  ]);
  const ids = users.map((u) => u._id);
  const rows = await Booking.aggregate<{ _id: Types.ObjectId; count: number; last: Date; lastTourId: Types.ObjectId }>([
    { $match: { userId: { $in: ids } } },
    { $sort: { createdAt: 1 } },
    { $group: { _id: '$userId', count: { $sum: 1 }, last: { $last: '$createdAt' }, lastTourId: { $last: '$tourId' } } },
  ]);
  const tours = await Tour.find({ _id: { $in: rows.map((r) => r.lastTourId) } }).select('title destination').lean();
  const tMap = new Map(tours.map((t) => [t._id.toString(), t]));
  const bMap = new Map(rows.map((r) => [r._id.toString(), r]));
  const items = users.map((u, i) => {
    const b = bMap.get(u._id.toString());
    const tour = b ? tMap.get(b.lastTourId.toString()) : undefined;
    return {
      row: p.skip + i + 1,
      ...serializeUser(u),
      bookingsCount: b?.count ?? 0,
      lastBookingAt: b?.last ?? null,
      lastBookingTitle: tour?.destination ?? null,
      createdAt: (u as UserLean & { createdAt?: Date }).createdAt ?? null,
    };
  });
  return { items, p, total };
}

export async function getUser(id: string) {
  const user = await User.findById(id).lean<UserLean>();
  if (!user) throw AppError.notFound('USER_NOT_FOUND', messages.notFound);
  const bookings = await Booking.find({ userId: user._id }).sort({ createdAt: -1 }).lean<BookingLean[]>();
  return { ...serializeUser(user), nationalId: bookings[0]?.passengers[0]?.nationalId ?? null, reservationCounts: await userBookingCounts(user._id), bookings: await serializeBookings(bookings), bookingStatusLabels };
}
