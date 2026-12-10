import type { Request, Response } from 'express';
import { currentUserId } from '../../middlewares/auth.js';
import { parsedBody, parsedParams, parsedQuery } from '../../middlewares/validate.js';
import { sendList } from '../../utils/http.js';
import * as service from './bookings.service.js';
import { getTicketForBooking } from './ticket.service.js';
import { adminBookingsQuery, createBookingBody, editBookingBody, idParams, myBookingsQuery } from './bookings.schema.js';

export async function create(req: Request, res: Response): Promise<void> {
  res.status(201).json({ data: await service.createBooking(currentUserId(req), parsedBody(req, createBookingBody)) });
}

export async function mine(req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.listMyBookings(currentUserId(req), parsedQuery(res, myBookingsQuery));
  sendList(res, items, p, total);
}

export async function detail(req: Request, res: Response): Promise<void> {
  const b = await service.loadOwnedBooking(parsedParams(res, idParams).id, currentUserId(req));
  res.json({ data: await service.serializeBooking(b) });
}

export async function ticket(req: Request, res: Response): Promise<void> {
  const id = parsedParams(res, idParams).id;
  await service.loadOwnedBooking(id, currentUserId(req));
  res.json({ data: await getTicketForBooking(id) });
}

export async function adminList(_req: Request, res: Response): Promise<void> {
  const { items, p, total } = await service.adminListBookings(parsedQuery(res, adminBookingsQuery));
  sendList(res, items, p, total);
}

export async function adminDetail(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.adminGetBooking(parsedParams(res, idParams).id) });
}

export async function adminEdit(req: Request, res: Response): Promise<void> {
  res.json({ data: await service.editBooking(parsedParams(res, idParams).id, parsedBody(req, editBookingBody)) });
}

export async function adminApprove(_req: Request, res: Response): Promise<void> {
  res.json({ data: await service.approveBooking(parsedParams(res, idParams).id) });
}

export async function adminInvoice(_req: Request, res: Response): Promise<void> {
  const { filename, pdf } = await service.buildInvoice(parsedParams(res, idParams).id);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
  res.send(pdf);
}
