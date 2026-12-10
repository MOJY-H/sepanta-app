import type { Request, Response } from 'express';
import { parsedParams, parsedQuery } from '../../middlewares/validate.js';
import { sendList } from '../../utils/http.js';
import * as service from './tours.service.js';
import { listToursQuery, slugParams } from './tours.schema.js';

export async function list(req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.listTours(parsedQuery(res, listToursQuery), req.user?.id);
  sendList(res, items, p, total);
}

export async function featured(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.featuredTours(req.user?.id) });
}

export async function detail(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.getTourBySlug(parsedParams(res, slugParams).slug, req.user?.id) });
}
