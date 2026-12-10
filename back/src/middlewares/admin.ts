import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { AppError } from '../utils/AppError.js';
import { messages } from '../config/labels.js';

export const admin: RequestHandler = (req: Request, _res: Response, next: NextFunction) => {
  if (req.user?.role !== 'admin') return next(AppError.forbidden('FORBIDDEN', messages.forbidden));
  next();
};
