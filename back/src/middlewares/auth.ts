import type { Request, RequestHandler } from 'express';
import { AppError } from '../utils/AppError.js';
import { messages } from '../config/labels.js';
import { ACCESS_COOKIE, verifyAccess, type Role } from '../utils/tokens.js';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: { id: string; role: Role };
    }
  }
}

function readUser(req: Request): void {
  const token: unknown = (req.cookies as Record<string, unknown> | undefined)?.[ACCESS_COOKIE];
  if (typeof token !== 'string') return;
  const payload = verifyAccess(token);
  if (payload) req.user = { id: payload.sub, role: payload.role };
}

export const auth: RequestHandler = (req, _res, next) => {
  readUser(req);
  if (!req.user) return next(AppError.unauthorized('UNAUTHORIZED', messages.unauthorized));
  next();
};

// Attaches req.user when a valid cookie exists, never fails.
export const optionalAuth: RequestHandler = (req, _res, next) => {
  readUser(req);
  next();
};

export function currentUserId(req: Request): string {
  if (!req.user) throw AppError.unauthorized('UNAUTHORIZED', messages.unauthorized);
  return req.user.id;
}
