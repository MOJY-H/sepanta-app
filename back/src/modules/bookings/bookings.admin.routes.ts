import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import * as c from './bookings.controller.js';
import { adminBookingsQuery, editBookingBody, idParams } from './bookings.schema.js';

export const bookingsAdminRouter = Router();

/**
 * @openapi
 * /admin/bookings:
 *   get:
 *     tags: [Admin Bookings]
 *     summary: لیست رزروها با فیلتر
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: query, name: status, schema: { type: string, enum: [pending_review, approved, awaiting_payment, completed, cancelled] } }
 *       - { in: query, name: paymentStatus, schema: { type: string, enum: [unpaid, partial, paid] } }
 *       - { in: query, name: tourId, schema: { type: string } }
 *       - { in: query, name: from, schema: { type: string, format: date-time } }
 *       - { in: query, name: to, schema: { type: string, format: date-time } }
 *       - { in: query, name: q, schema: { type: string } }
 *       - { in: query, name: page, schema: { type: integer } }
 *       - { in: query, name: limit, schema: { type: integer } }
 *     responses: { 200: { description: لیست رزروها } }
 */
bookingsAdminRouter.get('/', validate({ query: adminBookingsQuery }), c.adminList);

/**
 * @openapi
 * /admin/bookings/{id}:
 *   get:
 *     tags: [Admin Bookings]
 *     summary: جزئیات کامل رزرو (مسافر، تور، مالی، وضعیت)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: جزئیات } }
 *   patch:
 *     tags: [Admin Bookings]
 *     summary: ویرایش مسافران، تاریخ، تعداد و مراحل پرداخت (مبلغ کل دوباره محاسبه می‌شود)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: رزرو بروز شد } }
 */
bookingsAdminRouter.get('/:id', validate({ params: idParams }), c.adminDetail);
bookingsAdminRouter.patch('/:id', validate({ params: idParams, body: editBookingBody }), c.adminEdit);

/**
 * @openapi
 * /admin/bookings/{id}/approve:
 *   post:
 *     tags: [Admin Bookings]
 *     summary: تایید رزرو و کسر ظرفیت (اتمیک)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: تایید شد }, 409: { description: SEATS_UNAVAILABLE } }
 */
bookingsAdminRouter.post('/:id/approve', validate({ params: idParams }), c.adminApprove);

/**
 * @openapi
 * /admin/bookings/{id}/invoice:
 *   get:
 *     tags: [Admin Bookings]
 *     summary: چاپ/دانلود فاکتور PDF
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: فایل PDF } }
 */
bookingsAdminRouter.get('/:id/invoice', validate({ params: idParams }), c.adminInvoice);
