import { env } from '../config/env.js';
import { logger } from './logger.js';

const BASE = 'https://api.sms.ir/v1';

async function call(path: string, body: unknown): Promise<void> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-API-KEY': env.SMSIR_API_KEY },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`SMS.ir responded with ${res.status}`);
}

export async function sendOtpSms(phone: string, code: string): Promise<void> {
  if (env.SMSIR_SANDBOX) {
    logger.info({ phone, code }, '[SMS sandbox] OTP code');
    return;
  }
  await call('/send/verify', {
    mobile: phone,
    templateId: Number(env.SMSIR_TEMPLATE_ID),
    parameters: [{ name: 'Code', value: code }],
  });
}

export async function sendTextSms(phone: string, text: string): Promise<void> {
  if (env.SMSIR_SANDBOX || !env.SMSIR_LINE_NUMBER) {
    logger.info({ phone, text }, '[SMS sandbox] message');
    return;
  }
  await call('/send/bulk', { lineNumber: Number(env.SMSIR_LINE_NUMBER), messageText: text, mobiles: [phone] });
}
