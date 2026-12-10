import { Types, type QueryFilter, type SortOrder } from 'mongoose';
import type { z } from 'zod';
import { AppError } from '../../utils/AppError.js';
import { messages, tourStatusLabels, tourTypeLabels } from '../../config/labels.js';
import { escapeRegex, paginate } from '../../utils/http.js';
import { nextSeq } from '../../utils/counter.js';
import { Favorite } from '../users/favorite.model.js';
import { Tour, TourDate, type TourDoc } from './tour.model.js';
import type { listToursQuery } from './tours.schema.js';

export type TourLean = TourDoc & { _id: Types.ObjectId };

export const durationLabel = (days: number, nights: number): string => `${days}روز و${nights} شب`;

export async function nextTourCode(): Promise<string> {
  return `TR-${1000 + (await nextSeq('tour'))}`;
}

export function slugify(title: string, code: string): string {
  const base = title
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
  return `${base || 'tour'}-${code.toLowerCase()}`;
}

interface DateStats {
  remainingCapacity: number;
  nextDeparture: Date | null;
}

async function dateStats(tourIds: Types.ObjectId[]): Promise<Map<string, DateStats>> {
  const rows = await TourDate.aggregate<{ _id: Types.ObjectId; seats: number; next: Date }>([
    { $match: { tourId: { $in: tourIds }, isCancelled: false, departureDate: { $gte: new Date() } } },
    { $group: { _id: '$tourId', seats: { $sum: '$seatsLeft' }, next: { $min: '$departureDate' } } },
  ]);
  return new Map(rows.map((r) => [r._id.toString(), { remainingCapacity: r.seats, nextDeparture: r.next }]));
}

export async function favoriteIds(userId: string | undefined, tourIds: Types.ObjectId[]): Promise<Set<string>> {
  if (!userId || tourIds.length === 0) return new Set();
  const favs = await Favorite.find({ userId, tourId: { $in: tourIds } }).select('tourId').lean();
  return new Set(favs.map((f) => f.tourId.toString()));
}

export function serializeCard(tour: TourLean, stats: DateStats | undefined, isFavorite: boolean | undefined) {
  return {
    id: tour._id.toString(),
    code: tour.code,
    slug: tour.slug,
    title: tour.title,
    shortDescription: tour.shortDescription,
    type: tour.type,
    typeLabel: tourTypeLabels[tour.type],
    origin: tour.origin,
    destination: tour.destination,
    coverImage: tour.coverImage ?? null,
    pricePerPersonToman: tour.pricePerPersonToman,
    durationDays: tour.durationDays,
    durationNights: tour.durationNights,
    durationLabel: durationLabel(tour.durationDays, tour.durationNights),
    rating: tour.rating,
    reviewCount: tour.reviewCount,
    remainingCapacity: stats?.remainingCapacity ?? 0,
    nextDeparture: stats?.nextDeparture ?? null,
    status: tour.status,
    statusLabel: tourStatusLabels[tour.status],
    ...(isFavorite === undefined ? {} : { isFavorite }),
  };
}

export async function toCards(tours: TourLean[], userId?: string) {
  const ids = tours.map((t) => t._id);
  const [stats, favs] = await Promise.all([dateStats(ids), favoriteIds(userId, ids)]);
  return tours.map((t) => serializeCard(t, stats.get(t._id.toString()), userId ? favs.has(t._id.toString()) : undefined));
}

const sortMap: Record<z.infer<typeof listToursQuery>['sort'], Record<string, SortOrder>> = {
  newest: { createdAt: -1 },
  price_asc: { pricePerPersonToman: 1 },
  price_desc: { pricePerPersonToman: -1 },
  rating: { rating: -1 },
};

export async function listTours(q: z.infer<typeof listToursQuery>, userId?: string) {
  const filter: QueryFilter<TourDoc> = { status: 'active', isDeleted: false };
  if (q.type) filter.type = q.type;
  if (q.destination) filter.destination = new RegExp(escapeRegex(q.destination), 'i');
  if (q.q) {
    const rx = new RegExp(escapeRegex(q.q), 'i');
    filter.$or = [{ title: rx }, { destination: rx }, { shortDescription: rx }];
  }
  if (q.minPrice !== undefined || q.maxPrice !== undefined) {
    filter.pricePerPersonToman = {
      ...(q.minPrice !== undefined ? { $gte: q.minPrice } : {}),
      ...(q.maxPrice !== undefined ? { $lte: q.maxPrice } : {}),
    };
  }
  const p = paginate(q);
  const [tours, total] = await Promise.all([
    Tour.find(filter).sort(sortMap[q.sort]).skip(p.skip).limit(p.limit).lean<TourLean[]>(),
    Tour.countDocuments(filter),
  ]);
  return { items: await toCards(tours, userId), p, total };
}

export async function featuredTours(userId?: string) {
  const tours = await Tour.find({ isFeatured: true, status: 'active', isDeleted: false })
    .sort({ featuredOrder: 1 })
    .lean<TourLean[]>();
  return toCards(tours, userId);
}

export function serializeDates(dates: Array<{ _id: Types.ObjectId; departureDate: Date; returnDate: Date; capacity: number; seatsLeft: number; isCancelled: boolean }>) {
  return dates.map((d) => ({
    id: d._id.toString(),
    departureDate: d.departureDate,
    returnDate: d.returnDate,
    capacity: d.capacity,
    seatsLeft: d.seatsLeft,
    isCancelled: d.isCancelled,
  }));
}

export function serializeTourFull(tour: TourLean) {
  const { _id, __v: _v, isDeleted: _d, ...rest } = tour as TourLean & { __v?: number };
  return {
    ...rest,
    id: _id.toString(),
    durationLabel: durationLabel(tour.durationDays, tour.durationNights),
    typeLabel: tourTypeLabels[tour.type],
    statusLabel: tourStatusLabels[tour.status],
  };
}

export async function getTourBySlug(slug: string, userId?: string) {
  const tour = await Tour.findOne({ slug, isDeleted: false, status: { $in: ['active', 'full'] } }).lean<TourLean>();
  if (!tour) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  const [dates, stats, favs] = await Promise.all([
    TourDate.find({ tourId: tour._id, isCancelled: false, departureDate: { $gte: new Date() } }).sort({ departureDate: 1 }).lean(),
    dateStats([tour._id]),
    favoriteIds(userId, [tour._id]),
  ]);
  return {
    ...serializeTourFull(tour),
    remainingCapacity: stats.get(tour._id.toString())?.remainingCapacity ?? 0,
    dates: serializeDates(dates),
    ...(userId ? { isFavorite: favs.has(tour._id.toString()) } : {}),
  };
}

// full <-> active follows the total remaining seats of upcoming, non-cancelled dates.
export async function syncTourFullStatus(tourId: Types.ObjectId | string): Promise<void> {
  const id = new Types.ObjectId(tourId);
  const stats = (await dateStats([id])).get(id.toString());
  const remaining = stats?.remainingCapacity ?? 0;
  if (remaining === 0 && stats) await Tour.updateOne({ _id: id, status: 'active' }, { status: 'full' });
  else if (remaining > 0) await Tour.updateOne({ _id: id, status: 'full' }, { status: 'active' });
}
