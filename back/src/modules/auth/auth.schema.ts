import { z } from 'zod';
import { phoneSchema, trimmed } from '../../utils/http.js';
import { toEnglishDigits } from '../../utils/digits.js';

export const registerBody = z.object({ fullName: trimmed(100), phone: phoneSchema });
export const sendOtpBody = z.object({ phone: phoneSchema });
export const verifyOtpBody = z.object({
  phone: phoneSchema,
  code: z.preprocess((v) => (typeof v === 'string' ? toEnglishDigits(v.trim()) : v), z.string().regex(/^\d{4}$/, 'کد تایید باید ۴ رقم باشد')),
});
