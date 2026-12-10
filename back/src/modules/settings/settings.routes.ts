import { Router } from 'express';
import * as c from './settings.controller.js';

export const settingsRouter = Router();

/**
 * @openapi
 * /settings/public:
 *   get:
 *     tags: [Settings]
 *     summary: تصاویر صفحه اصلی و اطلاعات تماس و راهنمای پرداخت
 *     responses: { 200: { description: تنظیمات عمومی } }
 */
settingsRouter.get('/public', c.getPublic);
