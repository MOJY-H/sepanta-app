import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { userPaymentBody } from '../bookings/bookings.schema.js';
import * as c from './payments.controller.js';
import { idParams } from './payments.schema.js';

export const paymentsRouter = Router();

/**
 * @openapi
 * /bookings/{id}/payments:
 *   post:
 *     tags: [Payments]
 *     summary: ثبت پرداخت یک مرحله توسط کاربر همراه با کد پیگیری (در انتظار تایید ادمین)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [stageId, trackingCode], properties: { stageId: { type: string }, trackingCode: { type: string } } } } } }
 *     responses: { 201: { description: پرداخت ثبت شد } }
 */
paymentsRouter.post('/:id/payments', auth, validate({ params: idParams, body: userPaymentBody }), c.submit);
