import jwt from 'jsonwebtoken';
import { createHash, randomUUID } from 'node:crypto';
import type { CookieOptions, Response } from 'express';
import { cookieSecure, env } from '../config/env.js';
import { tokenConfig } from '../config/business.js';

export type Role = 'user' | 'admin';
export interface TokenPayload {
  sub: string;
  role: Role;
}

export function signAccess(payload: TokenPayload): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: tokenConfig.accessTtlSeconds });
}

export function signRefresh(payload: TokenPayload): string {
  return jwt.sign({ ...payload, jti: randomUUID() }, env.JWT_REFRESH_SECRET, {
    expiresIn: tokenConfig.refreshTtlSeconds,
  });
}

function verify(token: string, secret: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, secret);
    if (typeof decoded === 'string') return null;
    const { sub, role } = decoded;
    if (typeof sub !== 'string' || (role !== 'user' && role !== 'admin')) return null;
    return { sub, role };
  } catch {
    return null;
  }
}

export const verifyAccess = (token: string): TokenPayload | null => verify(token, env.JWT_ACCESS_SECRET);
export const verifyRefresh = (token: string): TokenPayload | null => verify(token, env.JWT_REFRESH_SECRET);
export const hashToken = (token: string): string => createHash('sha256').update(token).digest('hex');

export const ACCESS_COOKIE = 'access_token';
export const REFRESH_COOKIE = 'refresh_token';

const base: CookieOptions = { httpOnly: true, secure: cookieSecure, sameSite: 'lax' };

export function setAuthCookies(res: Response, access: string, refresh: string): void {
  res.cookie(ACCESS_COOKIE, access, { ...base, path: '/', maxAge: tokenConfig.accessTtlSeconds * 1000 });
  res.cookie(REFRESH_COOKIE, refresh, { ...base, path: '/api/auth', maxAge: tokenConfig.refreshTtlSeconds * 1000 });
}

export function clearAuthCookies(res: Response): void {
  res.clearCookie(ACCESS_COOKIE, { ...base, path: '/' });
  res.clearCookie(REFRESH_COOKIE, { ...base, path: '/api/auth' });
}
