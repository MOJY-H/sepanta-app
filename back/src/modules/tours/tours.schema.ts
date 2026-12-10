import { z } from 'zod';
import { objectIdSchema, paginationSchema } from '../../utils/http.js';

export const listToursQuery = paginationSchema.extend({
  type: z.enum(['domestic', 'foreign']).optional(),
  q: z.string().trim().min(1).max(100).optional(),
  destination: z.string().trim().min(1).max(100).optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  sort: z.enum(['newest', 'price_asc', 'price_desc', 'rating']).default('newest'),
});

export const slugParams = z.object({ slug: z.string().min(1).max(200) });
export const idParams = z.object({ id: objectIdSchema });
