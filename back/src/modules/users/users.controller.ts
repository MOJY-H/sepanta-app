import type { Request, Response } from 'express';
import { currentUserId } from '../../middlewares/auth.js';
import { parsedBody, parsedParams, parsedQuery } from '../../middlewares/validate.js';
import { AppError } from '../../utils/AppError.js';
import { messages } from '../../config/labels.js';
import { sendList } from '../../utils/http.js';
import * as service from './users.service.js';
import { favoritesQuery, tourIdParams, updateMeBody } from './users.schema.js';

export async function getMe(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.getMe(currentUserId(req)) });
}

export async function updateMe(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.updateMe(currentUserId(req), parsedBody(req, updateMeBody)) });
}

export async function uploadAvatar(req: Request, res: Response): Promise<void> {
  if (!req.file) throw AppError.badRequest('FILE_REQUIRED', messages.fileRequired);
  res.json({ data: await service.setAvatar(currentUserId(req), req.file) });
}

export async function listFavorites(req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.listFavorites(currentUserId(req), parsedQuery(res, favoritesQuery));
  sendList(res, items, p, total);
}

export async function addFavorite(req: Request, res: Response): Promise<void> {
  await service.addFavorite(currentUserId(req), parsedParams(res, tourIdParams).tourId);
  res.status(201).json({ data: { isFavorite: true } });
}

export async function removeFavorite(req: Request, res: Response): Promise<void> {
  await service.removeFavorite(currentUserId(req), parsedParams(res, tourIdParams).tourId);
  res.json({ data: { isFavorite: false } });
}
