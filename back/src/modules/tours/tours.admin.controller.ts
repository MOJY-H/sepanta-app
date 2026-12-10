import type { Request, Response } from 'express';
import { parsedBody, parsedParams, parsedQuery } from '../../middlewares/validate.js';
import { AppError } from '../../utils/AppError.js';
import { messages } from '../../config/labels.js';
import { sendList } from '../../utils/http.js';
import * as service from './tours.admin.service.js';
import { adminToursQuery, createDateBody, createTourBody, dateParams, featuredBody, idParams, removeImageBody, updateDateBody, updateTourBody } from './tours.admin.schema.js';

export async function list(_req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.adminListTours(parsedQuery(res, adminToursQuery));
  sendList(res, items, p, total);
}
export async function create(req: Request, res: Response): Promise<void> {
  res.status(201).json({ data: await service.adminCreateTour(parsedBody(req, createTourBody)) });
}
export async function detail(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.adminGetTour(parsedParams(res, idParams).id) });
}
export async function update(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.adminUpdateTour(parsedParams(res, idParams).id, parsedBody(req, updateTourBody)) });
}
export async function remove(_req: Request, res: Response): Promise<void> {
  await service.adminDeleteTour(parsedParams(res, idParams).id);
  res.json({ data: { deleted: true } });
}
export async function uploadImages(req: Request, res: Response): Promise<void> {
  const files = req.files;
  if (!Array.isArray(files) || files.length === 0) throw AppError.badRequest('FILE_REQUIRED', messages.fileRequired);
  res.status(201).json({ data: await service.addImages(parsedParams(res, idParams).id, files) });
}
export async function deleteImage(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.removeImage(parsedParams(res, idParams).id, parsedBody(req, removeImageBody).url) });
}
export async function addDate(req: Request, res: Response): Promise<void> {
  res.status(201).json({ data: await service.addDate(parsedParams(res, idParams).id, parsedBody(req, createDateBody)) });
}
export async function updateDate(req: Request, res: Response): Promise<void> {
  const { id, dateId } = parsedParams(res, dateParams);
  res.json({ data: await service.updateDate(id, dateId, parsedBody(req, updateDateBody)) });
}
export async function removeDate(_req: Request, res: Response): Promise<void> {
  const { id, dateId } = parsedParams(res, dateParams);
  await service.removeDate(id, dateId);
  res.json({ data: { deleted: true } });
}
export async function featured(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.setFeatured(parsedBody(req, featuredBody).tourIds) });
}
