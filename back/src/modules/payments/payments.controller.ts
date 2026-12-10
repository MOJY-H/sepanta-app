import type { Request, Response } from 'express';
import { currentUserId } from '../../middlewares/auth.js';
import { parsedBody, parsedParams } from '../../middlewares/validate.js';
import { userPaymentBody } from '../bookings/bookings.schema.js';
import * as service from './payments.service.js';
import { adminPaymentBody, idParams, rejectBody } from './payments.schema.js';

export async function submit(req: Request, res: Response): Promise<void> {
  const body = parsedBody(req, userPaymentBody);
  res.status(201).json({ data: await service.submitUserPayment(currentUserId(req), parsedParams(res, idParams).id, body) });
}

export async function adminRecord(req: Request, res: Response): Promise<void> {
  const data = await service.adminRecordPayment(currentUserId(req), parsedParams(res, idParams).id, parsedBody(req, adminPaymentBody));
  res.status(201).json({ data });
}

export async function confirm(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.confirmPayment(currentUserId(req), parsedParams(res, idParams).id) });
}

export async function reject(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.rejectPayment(currentUserId(req), parsedParams(res, idParams).id, parsedBody(req, rejectBody).note) });
}
