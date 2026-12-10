import type { Request, Response } from 'express';
import { currentUserId } from '../../middlewares/auth.js';
import { parsedBody, parsedParams, parsedQuery } from '../../middlewares/validate.js';
import { sendList } from '../../utils/http.js';
import { cancellationBody } from '../bookings/bookings.schema.js';
import * as service from './cancellations.service.js';
import { approveBody, createBody, emergencyBody, idParams, listQuery, rejectBody } from './cancellations.schema.js';

export async function request(req: Request, res: Response): Promise<void> {
  const { reason } = parsedBody(req, cancellationBody);
  res.status(201).json({ data: await service.requestCancellation(currentUserId(req), parsedParams(res, idParams).id, reason) });
}

export async function list(_req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.listCancellations(parsedQuery(res, listQuery));
  sendList(res, items, p, total);
}

export async function detail(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.getCancellation(parsedParams(res, idParams).id) });
}

export async function adminCreate(req: Request, res: Response): Promise<void> {
  res.status(201).json({ data: await service.adminCreateCancellation(parsedBody(req, createBody)) });
}

export async function approve(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.approveCancellation(parsedParams(res, idParams).id, parsedBody(req, approveBody)) });
}

export async function reject(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.rejectCancellation(parsedParams(res, idParams).id, parsedBody(req, rejectBody).note) });
}

export async function emergency(req: Request, res: Response): Promise<void> {
  const { reason, tourDateId } = parsedBody(req, emergencyBody);
  res.json({ data: await service.emergencyCancelTour(parsedParams(res, idParams).id, reason, tourDateId) });
}
