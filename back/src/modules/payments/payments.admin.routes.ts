import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import * as c from './payments.controller.js';
import { adminPaymentBody, idParams, rejectBody } from './payments.schema.js';

export const paymentsAdminRouter = Router();

/**
 * @openapi
 * /admin/bookings/{id}/payments:
 *   post:
 *     tags: [Admin Payments]
 *     summary: ثبت پرداخت توسط ادمین (تایید‌شده)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [amountToman, method], properties: { amountToman: { type: integer }, method: { type: string, enum: [card_to_card, cash, bank_transfer, online_gateway, other] }, paidAt: { type: string, format: date-time }, reference: { type: string } } } } } }
 *     responses: { 201: { description: پرداخت ثبت شد } }
 */
paymentsAdminRouter.post('/bookings/:id/payments', validate({ params: idParams, body: adminPaymentBody }), c.adminRecord);

/**
 * @openapi
 * /admin/payments/{id}/confirm:
 *   post:
 *     tags: [Admin Payments]
 *     summary: تایید پرداخت ثبت‌شده توسط کاربر
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: تایید شد } }
 */
paymentsAdminRouter.post('/payments/:id/confirm', validate({ params: idParams }), c.confirm);

/**
 * @openapi
 * /admin/payments/{id}/reject:
 *   post:
 *     tags: [Admin Payments]
 *     summary: رد پرداخت با یادداشت
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [note], properties: { note: { type: string } } } } } }
 *     responses: { 200: { description: رد شد } }
 */
paymentsAdminRouter.post('/payments/:id/reject', validate({ params: idParams, body: rejectBody }), c.reject);
