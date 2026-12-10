import { z } from 'zod';
import { amountSchema, dateSchema, objectIdSchema, trimmed } from '../../utils/http.js';
import { paymentMethods } from './payment.model.js';

export const adminPaymentBody = z.object({
  amountToman: amountSchema,
  method: z.enum(paymentMethods),
  paidAt: dateSchema.optional(),
  reference: z.string().trim().max(50).optional(),
  stageId: z.string().trim().max(100).optional(),
});
export const rejectBody = z.object({ note: trimmed(500) });
export const idParams = z.object({ id: objectIdSchema });
