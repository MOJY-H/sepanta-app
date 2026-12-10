import { randomBytes } from 'node:crypto';
import { AppError } from '../../utils/AppError.js';
import { messages } from '../../config/labels.js';
import { uploadFile } from '../../utils/blob.js';
import { qrBuffer, qrDataUrl } from '../../utils/qrcode.js';
import { buildTicketPdf } from '../../utils/pdf.js';
import { enqueueTicketPdf } from '../../jobs/pdf.queue.js';
import { Tour, TourDate } from '../tours/tour.model.js';
import { durationLabel } from '../tours/tours.service.js';
import { Booking, Ticket } from './booking.model.js';

const serviceLabels: Record<string, string> = {
  accommodation: 'اقامت',
  transfer: 'ترانسفر',
  guide: 'راهنما',
  insurance: 'بیمه مسافرتی',
  flight: 'پرواز',
};
export const serviceLabel = (s: string): string => serviceLabels[s] ?? s;

// Idempotent: creates the ticket record and queues the PDF job.
export async function issueTicket(bookingId: string): Promise<void> {
  if (await Ticket.exists({ bookingId })) return;
  const code = randomBytes(8).toString('hex').toUpperCase();
  try {
    await Ticket.create({ bookingId, code, qrDataUrl: await qrDataUrl(code) });
  } catch (err) {
    if ((err as { code?: number }).code === 11000) return;
    throw err;
  }
  await enqueueTicketPdf(bookingId);
}

async function loadTicketData(bookingId: string) {
  const booking = await Booking.findById(bookingId).lean();
  const ticket = await Ticket.findOne({ bookingId }).lean();
  if (!booking || !ticket) throw AppError.notFound('TICKET_NOT_FOUND', messages.notFound);
  const [tour, date] = await Promise.all([Tour.findById(booking.tourId).lean(), TourDate.findById(booking.tourDateId).lean()]);
  if (!tour || !date) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  return { booking, ticket, tour, date };
}

export async function generateTicketPdf(bookingId: string): Promise<void> {
  const { booking, ticket, tour, date } = await loadTicketData(bookingId);
  const pdf = await buildTicketPdf({
    code: ticket.code,
    bookingCode: booking.code,
    tourTitle: tour.title,
    tourSubtitle: tour.shortDescription,
    departureDate: date.departureDate,
    durationLabel: durationLabel(tour.durationDays, tour.durationNights),
    passengerCount: booking.passengerCount,
    origin: booking.origin ?? tour.origin,
    transport: tour.facilities?.transport ?? '',
    services: booking.services.map(serviceLabel),
    passengers: booking.passengers.map((p) => p.fullName),
    qr: await qrBuffer(ticket.code),
  });
  const url = await uploadFile('tickets', `${booking.code}.pdf`, pdf, 'application/pdf');
  await Ticket.updateOne({ _id: ticket._id }, { pdfUrl: url });
}

export async function getTicketForBooking(bookingId: string) {
  const booking = await Booking.findById(bookingId).lean();
  if (!booking) throw AppError.notFound('BOOKING_NOT_FOUND', messages.notFound);
  if (booking.status !== 'completed') throw AppError.badRequest('TICKET_NOT_AVAILABLE', messages.ticketNotAvailable);
  await issueTicket(bookingId);
  const { ticket, tour, date } = await loadTicketData(bookingId);
  return {
    code: ticket.code,
    bookingCode: booking.code,
    title: 'بلیط تور گردشگری',
    tourTitle: tour.title,
    tourSubtitle: tour.shortDescription,
    coverImage: tour.coverImage ?? null,
    departureDate: date.departureDate,
    returnDate: date.returnDate,
    durationLabel: durationLabel(tour.durationDays, tour.durationNights),
    passengerCount: booking.passengerCount,
    origin: booking.origin ?? tour.origin,
    transport: tour.facilities?.transport ?? '',
    services: booking.services.map(serviceLabel),
    passengers: booking.passengers.map((p) => p.fullName),
    qrDataUrl: ticket.qrDataUrl,
    pdfUrl: ticket.pdfUrl ?? null,
    issuedAt: ticket.issuedAt,
  };
}
