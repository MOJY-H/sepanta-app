import type { Request, Response } from 'express';
import { parsedParams, parsedQuery } from '../../middlewares/validate.js';
import { sendList } from '../../utils/http.js';
import * as service from './admin.service.js';
import { financeQuery, idParams, usersQuery } from './admin.schema.js';

export async function stats(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.getStats() });
}
export async function finance(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.getFinance(parsedQuery(res, financeQuery)) });
}
export async function users(_req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.listUsers(parsedQuery(res, usersQuery));
  sendList(res, items, p, total);
}
export async function user(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.getUser(parsedParams(res, idParams).id) });
}
