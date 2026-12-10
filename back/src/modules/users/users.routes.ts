import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { avatarUpload } from '../../middlewares/upload.js';
import * as c from './users.controller.js';
import { favoritesQuery, tourIdParams, updateMeBody } from './users.schema.js';

export const usersRouter = Router();
usersRouter.use(auth);

/**
 * @openapi
 * /users/me:
 *   get:
 *     tags: [Users]
 *     summary: پروفایل کاربر (نام، موبایل، تاریخ تولد، ایمیل، آواتار)
 *     security: [{ cookieAuth: [] }]
 *     responses: { 200: { description: پروفایل } }
 *   patch:
 *     tags: [Users]
 *     summary: ذخیره تغییرات پروفایل (fullName، birthDate، email)
 *     security: [{ cookieAuth: [] }]
 *     responses: { 200: { description: پروفایل بروز شد } }
 */
usersRouter.get('/me', c.getMe);
usersRouter.patch('/me', validate({ body: updateMeBody }), c.updateMe);

/**
 * @openapi
 * /users/me/avatar:
 *   post:
 *     tags: [Users]
 *     summary: آپلود آواتار (JPG/PNG حداکثر ۵ مگابایت، فیلد avatar)
 *     security: [{ cookieAuth: [] }]
 *     requestBody: { required: true, content: { multipart/form-data: { schema: { type: object, properties: { avatar: { type: string, format: binary } } } } } }
 *     responses: { 200: { description: پروفایل بروز شد } }
 */
usersRouter.post('/me/avatar', avatarUpload, c.uploadAvatar);

/**
 * @openapi
 * /users/me/favorites:
 *   get:
 *     tags: [Users]
 *     summary: لیست تورهای مورد علاقه
 *     security: [{ cookieAuth: [] }]
 *     responses: { 200: { description: کارت تورها } }
 */
usersRouter.get('/me/favorites', validate({ query: favoritesQuery }), c.listFavorites);

/**
 * @openapi
 * /users/me/favorites/{tourId}:
 *   post:
 *     tags: [Users]
 *     summary: افزودن تور به علاقه‌مندی‌ها
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: tourId, required: true, schema: { type: string } }
 *     responses: { 201: { description: اضافه شد } }
 *   delete:
 *     tags: [Users]
 *     summary: حذف تور از علاقه‌مندی‌ها
 *     security: [{ cookieAuth: [] }]
 *     parameters:
 *       - { in: path, name: tourId, required: true, schema: { type: string } }
 *     responses: { 200: { description: حذف شد } }
 */
usersRouter.post('/me/favorites/:tourId', validate({ params: tourIdParams }), c.addFavorite);
usersRouter.delete('/me/favorites/:tourId', validate({ params: tourIdParams }), c.removeFavorite);
