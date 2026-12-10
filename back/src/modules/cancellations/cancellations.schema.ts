import { z } from 'zod';
import { objectIdSchema, paginationSchema, trimmed } from '../../utils/http.js';

export const idParams = z.object({ id: objectIdSchema });
export const listQuery = paginationSchema.extend({
  status: z.enum(['under_review', 'approved', 'rejected']).optional(),
  q: z.string().trim().min(1).max(100).optional(),
});
export const createBody = z.object({
  bookingId: objectIdSchema,
  reason: trimmed(500),
  penaltyPercent: z.coerce.number().min(0).max(100).optional(),
});
export const approveBody = z.object({ penaltyPercent: z.coerce.number().min(0).max(100).optional(), adminNote: z.string().trim().max(500).optional() });
export const rejectBody = z.object({ note: trimmed(500) });
export const emergencyBody = z.object({ reason: trimmed(500), tourDateId: objectIdSchema.optional() });
