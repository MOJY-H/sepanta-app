import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { cancellationsRouter } from '../cancellations/cancellations.routes.js';
import { paymentsRouter } from '../payments/payments.routes.js';
import * as c from './bookings.controller.js';
import { createBookingBody, idParams, myBookingsQuery } from './bookings.schema.js';

export const bookingsRouter = Router();
bookingsRouter.use(auth);

/**
 * @openapi
 * /bookings:
 *   post:
 *     tags: [Bookings]
 *     summary: ایجاد رزرو (وضعیت اولیه در انتظار بررسی؛ مبلغ در سرور محاسبه می‌شود)
 *     security: [{ cookieAuth: [] }]
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [tourDateId, passengerCount, passengers, termsAccepted], properties: { tourDateId: { type: string }, passengerCount: { type: integer }, termsAccepted: { type: boolean }, passengers: { type: array, items: { type: object, required: [fullName, gender, nationalId, birthDate], properties: { fullName: { type: string }, gender: { type: string, enum: [female, male] }, nationalId: { type: string }, passportNumber: { type: string }, birthDate: { type: string, format: date } } } } } } } } }
 *     responses: { 201: { description: رزرو ساخته شد }, 409: { description: SEATS_UNAVAILABLE } }
 */
bookingsRouter.post('/', validate({ body: createBookingBody }), c.create);

/**
 * @openapi
 * /bookings/me:
 *   get:
 *     tags: [Bookings]
 *     summary: خرید های من
 *     security: [{ cookieAuth: [] }]
 *     responses: { 200: { description: لیست رزروهای کاربر } }
 */
bookingsRouter.get('/me', validate({ query: myBookingsQuery }), c.mine);

/**
 * @openapi
 * /bookings/{id}:
 *   get:
 *     tags: [Bookings]
 *     summary: جزئیات یک رزرو (فقط مالک) همراه با خلاصه پرداخت
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: جزئیات رزرو } }
 */
bookingsRouter.get('/:id', validate({ params: idParams }), c.detail);

/**
 * @openapi
 * /bookings/{id}/ticket:
 *   get:
 *     tags: [Bookings]
 *     summary: بلیط با QR و لینک PDF (فقط پس از پرداخت کامل)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: اطلاعات بلیط }, 400: { description: TICKET_NOT_AVAILABLE } }
 */
bookingsRouter.get('/:id/ticket', validate({ params: idParams }), c.ticket);

bookingsRouter.use(paymentsRouter);
bookingsRouter.use(cancellationsRouter);
