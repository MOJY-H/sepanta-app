import { randomInt, timingSafeEqual } from 'node:crypto';
import { env } from '../../config/env.js';
import { redis } from '../../config/redis.js';
import { otpConfig, tokenConfig } from '../../config/business.js';
import { messages } from '../../config/labels.js';
import { AppError } from '../../utils/AppError.js';
import { enqueueOtp } from '../../jobs/sms.queue.js';
import { hashToken, signAccess, signRefresh, verifyRefresh } from '../../utils/tokens.js';
import { logger } from '../../utils/logger.js';
import { User } from '../users/user.model.js';

const otpKey = (phone: string) => `otp:${phone}`;
const triesKey = (phone: string) => `otp-tries:${phone}`;
const sendKey = (phone: string) => `otp-send:${phone}`;
const refreshKey = (token: string) => `refresh:${hashToken(token)}`;

export async function register(fullName: string, phone: string): Promise<void> {
  if (await User.exists({ phone })) throw AppError.conflict('PHONE_EXISTS', messages.phoneExists);
  await User.create({ fullName, phone });
  await sendOtp(phone);
}

export async function sendOtp(phone: string): Promise<void> {
  if (!(await User.exists({ phone }))) throw AppError.notFound('USER_NOT_FOUND', messages.userNotFound);

  const sends = await redis.incr(sendKey(phone));
  if (sends === 1) await redis.expire(sendKey(phone), otpConfig.sendWindowSeconds);
  if (sends > otpConfig.maxSends) throw AppError.tooMany('OTP_TOO_MANY_REQUESTS', messages.otpTooMany);

  const code = env.SMSIR_SANDBOX && env.DEV_OTP ? env.DEV_OTP : String(randomInt(0, 10 ** otpConfig.length)).padStart(otpConfig.length, '0');
  await redis.set(otpKey(phone), code, 'EX', otpConfig.ttlSeconds);
  await redis.del(triesKey(phone));
  await enqueueOtp(phone, code);
  logger.debug({ phone }, 'OTP queued');
}

function sameCode(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

async function issueTokens(userId: string, role: 'user' | 'admin'): Promise<{ access: string; refresh: string }> {
  const payload = { sub: userId, role };
  const access = signAccess(payload);
  const refresh = signRefresh(payload);
  await redis.set(refreshKey(refresh), userId, 'EX', tokenConfig.refreshTtlSeconds);
  return { access, refresh };
}

export async function verifyOtp(phone: string, code: string) {
  const stored = await redis.get(otpKey(phone));
  if (!stored) throw AppError.badRequest('OTP_INVALID', messages.otpInvalid);

  const tries = await redis.incr(triesKey(phone));
  if (tries === 1) await redis.expire(triesKey(phone), otpConfig.ttlSeconds);
  if (tries > otpConfig.maxTries) {
    await redis.del(otpKey(phone), triesKey(phone));
    throw AppError.tooMany('OTP_LOCKED', messages.otpLocked);
  }
  if (!sameCode(stored, code)) throw AppError.badRequest('OTP_INVALID', messages.otpInvalid);

  await redis.del(otpKey(phone), triesKey(phone));
  const user = await User.findOne({ phone });
  if (!user) throw AppError.notFound('USER_NOT_FOUND', messages.userNotFound);
  const tokens = await issueTokens(user.id as string, user.role);
  return { user, ...tokens };
}

export async function refresh(token: string | undefined) {
  const payload = token ? verifyRefresh(token) : null;
  // GETDEL makes each refresh token single-use (rotation).
  if (!token || !payload || !(await redis.getdel(refreshKey(token)))) {
    throw AppError.unauthorized('INVALID_TOKEN', messages.invalidToken);
  }
  const user = await User.findById(payload.sub);
  if (!user) throw AppError.unauthorized('INVALID_TOKEN', messages.invalidToken);
  return issueTokens(user.id as string, user.role);
}

export async function logout(token: string | undefined): Promise<void> {
  if (token) await redis.del(refreshKey(token));
}
