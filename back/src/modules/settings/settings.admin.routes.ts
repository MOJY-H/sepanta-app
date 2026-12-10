import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { settingsImageUpload } from '../../middlewares/upload.js';
import * as c from './settings.controller.js';
import { updateSettingsBody } from './settings.schema.js';

export const settingsAdminRouter = Router();

/**
 * @openapi
 * /admin/settings:
 *   put:
 *     tags: [Admin Settings]
 *     summary: ویرایش تصاویر هیرو و تور داخلی و خارجی و اطلاعات تماس
 *     security: [{ cookieAuth: [] }]
 *     responses: { 200: { description: تنظیمات بروز شد } }
 */
settingsAdminRouter.put('/', validate({ body: updateSettingsBody }), c.update);

/**
 * @openapi
 * /admin/settings/images:
 *   post:
 *     tags: [Admin Settings]
 *     summary: آپلود تصویر (فیلد image) و دریافت آدرس
 *     security: [{ cookieAuth: [] }]
 *     requestBody: { required: true, content: { multipart/form-data: { schema: { type: object, properties: { image: { type: string, format: binary } } } } } }
 *     responses: { 201: { description: آدرس تصویر } }
 */
settingsAdminRouter.post('/images', settingsImageUpload, c.uploadImage);
