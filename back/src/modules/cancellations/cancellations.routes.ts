import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { cancellationBody } from '../bookings/bookings.schema.js';
import * as c from './cancellations.controller.js';
import { idParams } from './cancellations.schema.js';

export const cancellationsRouter = Router();

/**
 * @openapi
 * /bookings/{id}/cancellation:
 *   post:
 *     tags: [Cancellations]
 *     summary: درخواست کنسلی رزرو با ذکر علت (جریمه پیشنهادی محاسبه می‌شود)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [reason], properties: { reason: { type: string } } } } } }
 *     responses: { 201: { description: درخواست ثبت شد }, 409: { description: CANCELLATION_EXISTS } }
 */
cancellationsRouter.post('/:id/cancellation', auth, validate({ params: idParams, body: cancellationBody }), c.request);
