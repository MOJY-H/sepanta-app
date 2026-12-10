import type { Request, Response } from 'express';
import { currentUserId } from '../../middlewares/auth.js';
import { parsedBody, parsedParams, parsedQuery } from '../../middlewares/validate.js';
import { sendList } from '../../utils/http.js';
import * as service from './reviews.service.js';
import { createBody, listQuery, tourIdParams } from './reviews.schema.js';

export async function list(req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.listReviews(parsedParams(res, tourIdParams).id, parsedQuery(res, listQuery));
  sendList(res, items, p, total);
}

export async function create(req: Request, res: Response): Promise<void> {
  res.status(201).json({ data: await service.createReview(currentUserId(req), parsedParams(res, tourIdParams).id, parsedBody(req, createBody)) });
}
