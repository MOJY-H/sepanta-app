import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { otpIpLimiter } from '../../middlewares/rateLimit.js';
import * as c from './auth.controller.js';
import { registerBody, sendOtpBody, verifyOtpBody } from './auth.schema.js';

export const authRouter = Router();

/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: ثبت نام با نام و موبایل و ارسال کد تایید
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [fullName, phone], properties: { fullName: { type: string }, phone: { type: string, example: '09120000000' } } } } } }
 *     responses: { 201: { description: کد ارسال شد }, 409: { description: PHONE_EXISTS } }
 */
authRouter.post('/register', otpIpLimiter, validate({ body: registerBody }), c.register);

/**
 * @openapi
 * /auth/send-otp:
 *   post:
 *     tags: [Auth]
 *     summary: ارسال کد تایید ۴ رقمی برای ورود
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [phone], properties: { phone: { type: string } } } } } }
 *     responses: { 200: { description: کد ارسال شد }, 404: { description: USER_NOT_FOUND }, 429: { description: محدودیت ارسال } }
 */
authRouter.post('/send-otp', otpIpLimiter, validate({ body: sendOtpBody }), c.sendOtp);

/**
 * @openapi
 * /auth/verify-otp:
 *   post:
 *     tags: [Auth]
 *     summary: تایید کد و تنظیم کوکی‌های ورود
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, required: [phone, code], properties: { phone: { type: string }, code: { type: string, example: '1234' } } } } } }
 *     responses: { 200: { description: ورود موفق }, 400: { description: OTP_INVALID }, 429: { description: OTP_LOCKED } }
 */
authRouter.post('/verify-otp', otpIpLimiter, validate({ body: verifyOtpBody }), c.verifyOtp);

/**
 * @openapi
 * /auth/refresh:
 *   post:
 *     tags: [Auth]
 *     summary: دریافت توکن دسترسی جدید با کوکی refresh
 *     responses: { 200: { description: توکن جدید }, 401: { description: INVALID_TOKEN } }
 */
authRouter.post('/refresh', c.refresh);

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: خروج و پاک کردن کوکی‌ها
 *     responses: { 200: { description: خارج شدید } }
 */
authRouter.post('/logout', c.logout);
