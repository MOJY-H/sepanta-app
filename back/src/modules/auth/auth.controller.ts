import type { Request, Response } from 'express';
import { parsedBody } from '../../middlewares/validate.js';
import { REFRESH_COOKIE, clearAuthCookies, setAuthCookies } from '../../utils/tokens.js';
import { serializeUser } from '../users/users.service.js';
import * as service from './auth.service.js';
import { registerBody, sendOtpBody, verifyOtpBody } from './auth.schema.js';

export async function register(req: Request, res: Response): Promise<void> {
  const { fullName, phone } = parsedBody(req, registerBody);
  await service.register(fullName, phone);
  res.status(201).json({ data: { sent: true } });
}

export async function sendOtp(req: Request, res: Response): Promise<void> {
  await service.sendOtp(parsedBody(req, sendOtpBody).phone);
  res.json({ data: { sent: true } });
}

export async function verifyOtp(req: Request, res: Response): Promise<void> {
  const { phone, code } = parsedBody(req, verifyOtpBody);
  const { user, access, refresh } = await service.verifyOtp(phone, code);
  setAuthCookies(res, access, refresh);
  res.json({ data: serializeUser(user) });
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const token = (req.cookies as Record<string, string | undefined>)[REFRESH_COOKIE];
  const tokens = await service.refresh(token);
  setAuthCookies(res, tokens.access, tokens.refresh);
  res.json({ data: { refreshed: true } });
}

export async function logout(req: Request, res: Response): Promise<void> {
  await service.logout((req.cookies as Record<string, string | undefined>)[REFRESH_COOKIE]);
  clearAuthCookies(res);
  res.json({ data: { loggedOut: true } });
}
