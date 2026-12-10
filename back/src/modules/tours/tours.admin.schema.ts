import { z } from 'zod';
import { amountSchema, dateSchema, objectIdSchema, paginationSchema, trimmed } from '../../utils/http.js';
import { tourServices } from './tour.model.js';

const text = z.string().trim().max(10_000);

const tourFields = {
  title: trimmed(200),
  type: z.enum(['domestic', 'foreign']),
  origin: trimmed(100),
  destination: trimmed(100),
  durationDays: z.coerce.number().int().min(1).max(60),
  durationNights: z.coerce.number().int().min(0).max(60),
  capacity: z.coerce.number().int().min(1).max(1000),
  shortDescription: z.string().trim().max(300),
  description: text,
  itinerary: text,
  rules: text,
  cancellationPolicy: text,
  requiredDocuments: text,
  insurance: text,
  liability: text,
  programChanges: text,
  checkInOut: text,
  facilities: z.object({ hotel: text, meals: text, guide: text, transport: text }).partial(),
  hotelStars: z.coerce.number().int().min(0).max(5),
  services: z.array(z.enum(tourServices)).max(5),
  pricePerPersonToman: amountSchema,
  status: z.enum(['active', 'draft', 'inactive']),
};

export const createTourBody = z
  .object(tourFields)
  .partial()
  .required({ title: true, type: true, origin: true, destination: true, durationDays: true, durationNights: true, capacity: true, pricePerPersonToman: true })
  .extend({ departureDate: dateSchema.optional(), returnDate: dateSchema.optional() })
  .refine((b) => !b.departureDate === !b.returnDate, { message: 'تاریخ رفت و برگشت باید با هم ارسال شوند', path: ['returnDate'] })
  .refine((b) => !b.departureDate || !b.returnDate || b.returnDate >= b.departureDate, { message: 'تاریخ برگشت نمی‌تواند قبل از تاریخ رفت باشد', path: ['returnDate'] });

export const updateTourBody = z.object(tourFields).partial();

export const adminToursQuery = paginationSchema.extend({
  q: z.string().trim().min(1).max(100).optional(),
  status: z.enum(['active', 'draft', 'inactive', 'full']).optional(),
});

export const idParams = z.object({ id: objectIdSchema });
export const dateParams = z.object({ id: objectIdSchema, dateId: objectIdSchema });

export const createDateBody = z
  .object({ departureDate: dateSchema, returnDate: dateSchema, capacity: z.coerce.number().int().min(1).max(1000) })
  .refine((b) => b.returnDate >= b.departureDate, { message: 'تاریخ برگشت نمی‌تواند قبل از تاریخ رفت باشد', path: ['returnDate'] });
export const updateDateBody = z.object({ departureDate: dateSchema, returnDate: dateSchema, capacity: z.coerce.number().int().min(1).max(1000) }).partial();

export const removeImageBody = z.object({ url: trimmed(500) });
export const featuredBody = z.object({ tourIds: z.array(objectIdSchema).max(20) });
