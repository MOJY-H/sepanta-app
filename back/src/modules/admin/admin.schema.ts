import { z } from 'zod';
import { objectIdSchema, paginationSchema } from '../../utils/http.js';

export const financeQuery = z.object({
  month: z.coerce.number().int().min(1).max(12).optional(),
  year: z.coerce.number().int().min(1300).max(1600).optional(),
});
export const usersQuery = paginationSchema.extend({ q: z.string().trim().min(1).max(100).optional() });
export const idParams = z.object({ id: objectIdSchema });
