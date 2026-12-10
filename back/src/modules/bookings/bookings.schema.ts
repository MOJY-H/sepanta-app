import { z } from 'zod';
import { amountSchema, dateSchema, nationalIdSchema, objectIdSchema, paginationSchema, trimmed } from '../../utils/http.js';
import { messages } from '../../config/labels.js';
import { bookingStatuses } from './booking.model.js';

export const passengerSchema = z.object({
  fullName: trimmed(100),
  gender: z.enum(['female', 'male']),
  nationalId: nationalIdSchema,
  passportNumber: z.string().trim().min(1).max(20).optional(),
  birthDate: dateSchema,
});

export const createBookingBody = z
  .object({
    tourDateId: objectIdSchema,
    passengerCount: z.coerce.number().int().min(1).max(20),
    passengers: z.array(passengerSchema).min(1).max(20),
    termsAccepted: z.literal(true, { error: messages.termsRequired }),
  })
  .refine((b) => b.passengers.length === b.passengerCount, { message: 'تعداد مسافران با اطلاعات واردشده برابر نیست', path: ['passengers'] });

export const idParams = z.object({ id: objectIdSchema });
export const myBookingsQuery = paginationSchema;

export const adminBookingsQuery = paginationSchema.extend({
  status: z.enum(bookingStatuses).optional(),
  paymentStatus: z.enum(['unpaid', 'partial', 'paid']).optional(),
  tourId: objectIdSchema.optional(),
  from: dateSchema.optional(),
  to: dateSchema.optional(),
  q: z.string().trim().min(1).max(100).optional(),
});

export const editBookingBody = z.object({
  passengers: z.array(passengerSchema).min(1).max(20).optional(),
  passengerCount: z.coerce.number().int().min(1).max(20).optional(),
  tourDateId: objectIdSchema.optional(),
  adminNote: z.string().trim().max(1000).optional(),
  paymentSchedule: z
    .array(z.object({ stageId: z.string().optional(), title: trimmed(100), amountToman: amountSchema, dueDate: dateSchema.optional() }))
    .min(1)
    .max(10)
    .optional(),
});

export const cancellationBody = z.object({ reason: trimmed(500) });
export const userPaymentBody = z.object({ stageId: trimmed(100), trackingCode: trimmed(50) });
