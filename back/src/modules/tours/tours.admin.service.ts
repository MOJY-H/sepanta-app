import { Types, type QueryFilter } from 'mongoose';
import type { z } from 'zod';
import { AppError } from '../../utils/AppError.js';
import { messages } from '../../config/labels.js';
import { maxTourImages } from '../../config/business.js';
import { deleteFile, uploadFile } from '../../utils/blob.js';
import { escapeRegex, paginate } from '../../utils/http.js';
import { Booking } from '../bookings/booking.model.js';
import { Tour, TourDate, type TourDoc } from './tour.model.js';
import { featuredTours, nextTourCode, serializeDates, serializeTourFull, slugify, syncTourFullStatus, type TourLean } from './tours.service.js';
import type { adminToursQuery, createDateBody, createTourBody, updateDateBody, updateTourBody } from './tours.admin.schema.js';

async function loadTour(id: string) {
  const tour = await Tour.findOne({ _id: id, isDeleted: false });
  if (!tour) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  return tour;
}

export async function adminListTours(q: z.infer<typeof adminToursQuery>) {
  const filter: QueryFilter<TourDoc> = { isDeleted: false };
  if (q.status) filter.status = q.status;
  if (q.q) {
    const rx = new RegExp(escapeRegex(q.q), 'i');
    filter.$or = [{ title: rx }, { code: rx }, { destination: rx }];
  }
  const p = paginate(q);
  const [tours, total] = await Promise.all([
    Tour.find(filter).sort({ createdAt: -1 }).skip(p.skip).limit(p.limit).lean<TourLean[]>(),
    Tour.countDocuments(filter),
  ]);
  const dates = await TourDate.find({ tourId: { $in: tours.map((t) => t._id) }, isCancelled: false }).sort({ departureDate: 1 }).lean();
  const now = Date.now();
  const items = tours.map((t) => {
    const own = dates.filter((d) => d.tourId.equals(t._id));
    const upcoming = own.filter((d) => d.departureDate.getTime() >= now);
    const shown = upcoming[0] ?? own[own.length - 1];
    return {
      id: t._id.toString(),
      code: t.code,
      title: t.title,
      destination: t.destination,
      type: t.type,
      pricePerPersonToman: t.pricePerPersonToman,
      capacity: t.capacity,
      remainingCapacity: upcoming.reduce((a, d) => a + d.seatsLeft, 0),
      departureDate: shown?.departureDate ?? null,
      returnDate: shown?.returnDate ?? null,
      coverImage: t.coverImage ?? null,
      status: t.status,
      statusLabel: serializeTourFull(t).statusLabel,
    };
  });
  return { items, p, total };
}

export async function adminGetTour(id: string) {
  const tour = await Tour.findOne({ _id: id, isDeleted: false }).lean<TourLean>();
  if (!tour) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  const dates = await TourDate.find({ tourId: tour._id }).sort({ departureDate: 1 }).lean();
  return { ...serializeTourFull(tour), dates: serializeDates(dates) };
}

export async function adminCreateTour(input: z.infer<typeof createTourBody>) {
  const { departureDate, returnDate, ...fields } = input;
  const code = await nextTourCode();
  const tour = await Tour.create({ ...fields, code, slug: slugify(fields.title, code) });
  if (departureDate && returnDate) {
    await TourDate.create({ tourId: tour._id, departureDate, returnDate, capacity: tour.capacity, seatsLeft: tour.capacity });
  }
  return adminGetTour(tour.id as string);
}

export async function adminUpdateTour(id: string, input: z.infer<typeof updateTourBody>) {
  const tour = await loadTour(id);
  const { facilities, ...rest } = input;
  tour.set(rest);
  if (facilities) for (const [k, v] of Object.entries(facilities)) tour.set(`facilities.${k}`, v);
  await tour.save();
  if (input.status === 'active') await syncTourFullStatus(tour._id);
  return adminGetTour(id);
}

export async function adminDeleteTour(id: string): Promise<void> {
  const tour = await loadTour(id);
  tour.isDeleted = true;
  tour.status = 'inactive';
  tour.isFeatured = false;
  await tour.save();
}

export async function addImages(id: string, files: Express.Multer.File[]) {
  const tour = await loadTour(id);
  if (tour.images.length + files.length > maxTourImages) throw AppError.badRequest('IMAGE_LIMIT', messages.imageLimit);
  const urls = await Promise.all(files.map((f) => uploadFile('tours', f.originalname, f.buffer, f.mimetype)));
  tour.images.push(...urls);
  tour.coverImage = tour.images[0];
  await tour.save();
  return { images: tour.images, coverImage: tour.coverImage ?? null };
}

export async function removeImage(id: string, url: string) {
  const tour = await loadTour(id);
  const index = tour.images.indexOf(url);
  if (index === -1) throw AppError.notFound('IMAGE_NOT_FOUND', messages.notFound);
  tour.images.splice(index, 1);
  tour.coverImage = tour.images[0];
  await tour.save();
  await deleteFile(url);
  return { images: tour.images, coverImage: tour.coverImage ?? null };
}

export async function addDate(id: string, input: z.infer<typeof createDateBody>) {
  const tour = await loadTour(id);
  const date = await TourDate.create({ tourId: tour._id, ...input, seatsLeft: input.capacity });
  await syncTourFullStatus(tour._id);
  return serializeDates([date.toObject()])[0];
}

export async function updateDate(id: string, dateId: string, input: z.infer<typeof updateDateBody>) {
  const tour = await loadTour(id);
  const date = await TourDate.findOne({ _id: dateId, tourId: tour._id });
  if (!date) throw AppError.notFound('DATE_NOT_FOUND', messages.notFound);
  const departureDate = input.departureDate ?? date.departureDate;
  const returnDate = input.returnDate ?? date.returnDate;
  if (returnDate < departureDate) throw AppError.badRequest('VALIDATION_ERROR', 'تاریخ برگشت نمی‌تواند قبل از تاریخ رفت باشد');

  const diff = (input.capacity ?? date.capacity) - date.capacity;
  const res = await TourDate.updateOne(
    { _id: dateId, ...(diff < 0 ? { seatsLeft: { $gte: -diff } } : {}) },
    { $set: { departureDate, returnDate, capacity: input.capacity ?? date.capacity }, $inc: { seatsLeft: diff } },
  );
  if (res.matchedCount === 0) throw AppError.conflict('SEATS_UNAVAILABLE', messages.seatsUnavailable);
  await syncTourFullStatus(tour._id);
  const fresh = await TourDate.findById(dateId).lean();
  return serializeDates(fresh ? [fresh] : [])[0];
}

export async function removeDate(id: string, dateId: string): Promise<void> {
  const tour = await loadTour(id);
  if (await Booking.exists({ tourDateId: dateId, status: { $ne: 'cancelled' } })) throw AppError.conflict('DATE_HAS_BOOKINGS', messages.dateHasBookings);
  const res = await TourDate.deleteOne({ _id: dateId, tourId: tour._id });
  if (res.deletedCount === 0) throw AppError.notFound('DATE_NOT_FOUND', messages.notFound);
  await syncTourFullStatus(tour._id);
}

export async function setFeatured(tourIds: string[]) {
  const unique = [...new Set(tourIds)];
  await Tour.updateMany({ isFeatured: true }, { isFeatured: false, featuredOrder: 0 });
  await Tour.bulkWrite(
    unique.map((tid, i) => ({
      updateOne: { filter: { _id: new Types.ObjectId(tid), isDeleted: false }, update: { isFeatured: true, featuredOrder: i } },
    })),
  );
  return featuredTours();
}
