import { Router } from 'express';
import { optionalAuth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import * as c from './tours.controller.js';
import { listToursQuery, slugParams } from './tours.schema.js';

export const toursRouter = Router();

/**
 * @openapi
 * /tours:
 *   get:
 *     tags: [Tours]
 *     summary: لیست و جستجوی تورهای فعال (با isFavorite برای کاربر واردشده)
 *     parameters:
 *       - { in: query, name: type, schema: { type: string, enum: [domestic, foreign] } }
 *       - { in: query, name: q, schema: { type: string } }
 *       - { in: query, name: destination, schema: { type: string } }
 *       - { in: query, name: minPrice, schema: { type: integer } }
 *       - { in: query, name: maxPrice, schema: { type: integer } }
 *       - { in: query, name: sort, schema: { type: string, enum: [newest, price_asc, price_desc, rating] } }
 *       - { in: query, name: page, schema: { type: integer } }
 *       - { in: query, name: limit, schema: { type: integer } }
 *     responses: { 200: { description: لیست تورها } }
 */
toursRouter.get('/', optionalAuth, validate({ query: listToursQuery }), c.list);

/**
 * @openapi
 * /tours/featured:
 *   get:
 *     tags: [Tours]
 *     summary: تورهای پیشنهادی صفحه اصلی
 *     responses: { 200: { description: کارت تورهای پیشنهادی } }
 */
toursRouter.get('/featured', optionalAuth, c.featured);

/**
 * @openapi
 * /tours/{slug}:
 *   get:
 *     tags: [Tours]
 *     summary: جزئیات تور با تاریخ‌ها و ظرفیت باقی‌مانده
 *     parameters:
 *       - { in: path, name: slug, required: true, schema: { type: string } }
 *     responses: { 200: { description: جزئیات تور }, 404: { description: TOUR_NOT_FOUND } }
 */
toursRouter.get('/:slug', optionalAuth, validate({ params: slugParams }), c.detail);
