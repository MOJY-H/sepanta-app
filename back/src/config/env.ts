import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  MONGODB_URI: z.string().min(1).default('mongodb://localhost:27017/sepanta'),
  REDIS_URL: z.string().min(1).default('redis://localhost:6379'),
  JWT_ACCESS_SECRET: z.string().min(1),
  JWT_REFRESH_SECRET: z.string().min(1),
  SMSIR_API_KEY: z.string().default(''),
  SMSIR_TEMPLATE_ID: z.string().default(''),
  SMSIR_LINE_NUMBER: z.string().default(''),
  SMSIR_SANDBOX: z
    .enum(['true', 'false'])
    .default('true')
    .transform((v) => v === 'true'),
  BLOB_READ_WRITE_TOKEN: z.string().default(''),
  FRONTEND_URL: z.string().url().default('http://localhost:3000'),
  API_PUBLIC_URL: z.string().url().default('http://localhost:4000'),
  COOKIE_SECURE: z.enum(['true', 'false']).optional().transform((v) => (v === undefined ? undefined : v === 'true')),
  ENABLE_DOCS: z.enum(['true', 'false']).optional().transform((v) => (v === undefined ? undefined : v === 'true')),
  // Fixed OTP for local testing; only honoured while SMSIR_SANDBOX=true.
  DEV_OTP: z.string().regex(/^\d{4}$/).optional(),
  PAYMENT_DEADLINE_DAYS: z.coerce.number().int().positive().default(7),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment variables:', z.prettifyError(parsed.error));
  process.exit(1);
}

export const env = parsed.data;
export const isProd = env.NODE_ENV === 'production';
export const cookieSecure = env.COOKIE_SECURE ?? isProd;
export const docsEnabled = env.ENABLE_DOCS ?? !isProd;
