import { Router } from 'express';
import { admin } from '../../middlewares/admin.js';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { bookingsAdminRouter } from '../bookings/bookings.admin.routes.js';
import { cancellationsAdminRouter } from '../cancellations/cancellations.admin.routes.js';
import { paymentsAdminRouter } from '../payments/payments.admin.routes.js';
import { settingsAdminRouter } from '../settings/settings.admin.routes.js';
import { featuredAdminRouter, toursAdminRouter } from '../tours/tours.admin.routes.js';
import * as c from './admin.controller.js';
import { financeQuery, idParams, usersQuery } from './admin.schema.js';

export const adminRouter = Router();
adminRouter.use(auth, admin);

/**
 * @openapi
 * /admin/stats:
 *   get:
 *     tags: [Admin Dashboard]
 *     summary: چهار کارت داشبورد (درآمد کل، تور فعال، رزرو انجام شده، کاربر ثبت نام شده)
 *     security: [{ cookieAuth: [] }]
 *     responses: { 200: { description: آمار } }
 */
adminRouter.get('/stats', c.stats);

/**
 * @openapi
 * /admin/finance:
 *   get:
 *     tags: [Admin Finance]
 *     summary: مالی ماهانه (تعداد تور، تراکنش ها، درآمد کل، آخرین تراکنش ها، نمودار فروش). ماه و سال شمسی
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: query, name: month, schema: { type: integer, minimum: 1, maximum: 12 } }
 *       - { in: query, name: year, schema: { type: integer, example: 1405 } }
 *     responses: { 200: { description: گزارش مالی } }
 */
adminRouter.get('/finance', validate({ query: financeQuery }), c.finance);

/**
 * @openapi
 * /admin/users:
 *   get:
 *     tags: [Admin Users]
 *     summary: لیست مسافرین با تعداد رزرو و آخرین رزرو
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: query, name: q, schema: { type: string } }
 *       - { in: query, name: page, schema: { type: integer } }
 *       - { in: query, name: limit, schema: { type: integer } }
 *     responses: { 200: { description: لیست مسافرین } }
 */
adminRouter.get('/users', validate({ query: usersQuery }), c.users);

/**
 * @openapi
 * /admin/users/{id}:
 *   get:
 *     tags: [Admin Users]
 *     summary: جزئیات کاربر همراه با رزروها
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses: { 200: { description: جزئیات کاربر } }
 */
adminRouter.get('/users/:id', validate({ params: idParams }), c.user);

adminRouter.use('/tours', toursAdminRouter);
adminRouter.use('/featured-tours', featuredAdminRouter);
adminRouter.use('/bookings', bookingsAdminRouter);
adminRouter.use('/cancellations', cancellationsAdminRouter);
adminRouter.use('/settings', settingsAdminRouter);
adminRouter.use(paymentsAdminRouter);
