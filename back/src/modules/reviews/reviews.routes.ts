import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import * as c from './reviews.controller.js';
import { createBody, listQuery, tourIdParams } from './reviews.schema.js';

export const reviewsRouter = Router();

/**
 * @openapi
 * /tours/{id}/reviews:
 *   get:
 *     tags: [Reviews]
 *     summary: "[ADDED] لیست نظرات یک تور"
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: لیست نظرات } }
 *   post:
 *     tags: [Reviews]
 *     summary: "[ADDED] ثبت امتیاز و نظر (هر کاربر یک بار)"
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [rating], properties: { rating: { type: integer, minimum: 1, maximum: 5 }, comment: { type: string } } } } } }
 *     responses: { 201: { description: ثبت شد }, 409: { description: REVIEW_EXISTS } }
 */
reviewsRouter.get('/:id/reviews', validate({ params: tourIdParams, query: listQuery }), c.list);
reviewsRouter.post('/:id/reviews', auth, validate({ params: tourIdParams, body: createBody }), c.create);
