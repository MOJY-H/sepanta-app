import type { Request, Response } from 'express';
import { parsedBody } from '../../middlewares/validate.js';
import { AppError } from '../../utils/AppError.js';
import { messages } from '../../config/labels.js';
import * as service from './settings.service.js';
import { updateSettingsBody } from './settings.schema.js';

export async function getPublic(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.getSettings() });
}

export async function update(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.updateSettings(parsedBody(req, updateSettingsBody)) });
}

export async function uploadImage(req: Request, res: Response): Promise<void> {
  if (!req.file) throw AppError.badRequest('FILE_REQUIRED', messages.fileRequired);
  res.status(201).json({ data: { url: await service.uploadSettingsImage(req.file) } });
}
