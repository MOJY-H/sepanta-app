import { z } from 'zod';
import { dateSchema, paginationSchema, objectIdSchema } from '../../utils/http.js';

export const updateMeBody = z
  .object({
    fullName: z.string().trim().min(1).max(100),
    birthDate: dateSchema.nullable(),
    email: z.string().trim().toLowerCase().email('ایمیل معتبر نیست').max(150).or(z.literal('')),
  })
  .partial();

export const favoritesQuery = paginationSchema;
export const tourIdParams = z.object({ tourId: objectIdSchema });
