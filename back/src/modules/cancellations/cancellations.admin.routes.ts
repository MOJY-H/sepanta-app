import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import * as c from './cancellations.controller.js';
import { approveBody, createBody, idParams, listQuery, rejectBody } from './cancellations.schema.js';

export const cancellationsAdminRouter = Router();

/**
 * @openapi
 * /admin/cancellations:
 *   get:
 *     tags: [Admin Cancellations]
 *     summary: جدول کنسلی با فیلتر وضعیت و جستجو
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: query, name: status, schema: { type: string, enum: [under_review, approved, rejected] } }
 *       - { in: query, name: q, schema: { type: string } }
 *       - { in: query, name: page, schema: { type: integer } }
 *       - { in: query, name: limit, schema: { type: integer } }
 *     responses: { 200: { description: لیست کنسلی‌ها (meta.total = تعداد کنسلی) } }
 *   post:
 *     tags: [Admin Cancellations]
 *     summary: افزودن کنسلی جدید برای یک رزرو
 *     security: [{ cookieAuth: [] }]
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [bookingId, reason], properties: { bookingId: { type: string }, reason: { type: string }, penaltyPercent: { type: number } } } } } }
 *     responses: { 201: { description: ثبت شد } }
 */
cancellationsAdminRouter.get('/', validate({ query: listQuery }), c.list);
cancellationsAdminRouter.post('/', validate({ body: createBody }), c.adminCreate);

/**
 * @openapi
 * /admin/cancellations/{id}:
 *   get:
 *     tags: [Admin Cancellations]
 *     summary: جزئیات درخواست کنسلی
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: جزئیات } }
 */
cancellationsAdminRouter.get('/:id', validate({ params: idParams }), c.detail);

/**
 * @openapi
 * /admin/cancellations/{id}/approve:
 *   post:
 *     tags: [Admin Cancellations]
 *     summary: تایید درخواست کنسلی (امکان تغییر درصد جریمه)
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { content: { application/json: { schema: { type: object, properties: { penaltyPercent: { type: number }, adminNote: { type: string } } } } } }
 *     responses: { 200: { description: تایید شد } }
 */
cancellationsAdminRouter.post('/:id/approve', validate({ params: idParams, body: approveBody }), c.approve);

/**
 * @openapi
 * /admin/cancellations/{id}/reject:
 *   post:
 *     tags: [Admin Cancellations]
 *     summary: رد درخواست کنسلی با یادداشت
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [note], properties: { note: { type: string } } } } } }
 *     responses: { 200: { description: رد شد } }
 */
cancellationsAdminRouter.post('/:id/reject', validate({ params: idParams, body: rejectBody }), c.reject);
