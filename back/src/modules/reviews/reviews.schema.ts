import { z } from 'zod';
import { objectIdSchema, paginationSchema } from '../../utils/http.js';

export const tourIdParams = z.object({ id: objectIdSchema });
export const listQuery = paginationSchema;
export const createBody = z.object({ rating: z.coerce.number().int().min(1).max(5), comment: z.string().trim().max(1000).default('') });
