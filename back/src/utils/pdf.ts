import { createRequire } from 'node:module';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import { formatJalali } from './jalali.js';
import { toPersianDigits } from './digits.js';

const require = createRequire(import.meta.url);
const fontDir = path.join(path.dirname(require.resolve('vazirmatn/package.json')), 'fonts', 'ttf');
const REGULAR = path.join(fontDir, 'Vazirmatn-Regular.ttf');
const BOLD = path.join(fontDir, 'Vazirmatn-Bold.ttf');

// PDFKit shapes Arabic script but reverses runs of Persian digits; pre-reverse them so numbers read correctly.
export function rtl(text: string): string {
  return toPersianDigits(text).replace(/[۰-۹]+(?:[/.,:٬][۰-۹]+)*/g, (run) => [...run].reverse().join(''));
}

export const formatPrice = (n: number): string => rtl(n.toLocaleString('en-US').replace(/,/g, '٬'));
export const formatDate = (d: Date): string => rtl(formatJalali(d));

function collect(doc: PDFKit.PDFDocument): Promise<Buffer> {
  const chunks: Buffer[] = [];
  return new Promise((resolve, reject) => {
    doc.on('data', (c: Buffer) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });
}

function create(): PDFKit.PDFDocument {
  const doc = new PDFDocument({ size: 'A4', margin: 40 });
  doc.registerFont('regular', REGULAR);
  doc.registerFont('bold', BOLD);
  return doc;
}

function row(doc: PDFKit.PDFDocument, label: string, value: string): void {
  const x = doc.page.margins.left;
  const w = doc.page.width - x - doc.page.margins.right;
  const y = doc.y;
  doc.font('bold').fontSize(11).text(rtl(label), x + w / 2, y, { width: w / 2, align: 'right' });
  doc.font('regular').fontSize(11).text(rtl(value), x, y, { width: w / 2, align: 'right' });
  doc.moveDown(0.6);
}

function title(doc: PDFKit.PDFDocument, text: string): void {
  doc.font('bold').fontSize(20).text(rtl(text), { align: 'center' });
  doc.moveDown();
}

function section(doc: PDFKit.PDFDocument, text: string): void {
  doc.moveDown(0.5).font('bold').fontSize(13).fillColor('#a07a1a').text(rtl(text), { align: 'right' }).fillColor('#000');
  doc.moveDown(0.4);
}

export interface TicketPdfData {
  code: string;
  bookingCode: string;
  tourTitle: string;
  tourSubtitle: string;
  departureDate: Date;
  durationLabel: string;
  passengerCount: number;
  origin: string;
  transport: string;
  services: string[];
  passengers: string[];
  qr: Buffer;
}

export function buildTicketPdf(d: TicketPdfData): Promise<Buffer> {
  const doc = create();
  const done = collect(doc);
  title(doc, 'بلیط تور گردشگری');
  doc.font('bold').fontSize(15).text(rtl(d.tourTitle), { align: 'center' });
  doc.font('regular').fontSize(11).text(rtl(d.tourSubtitle), { align: 'center' });
  doc.moveDown();
  row(doc, 'کد رزرو', d.bookingCode);
  row(doc, 'تاریخ حرکت', formatDate(d.departureDate));
  row(doc, 'مدت تور', d.durationLabel);
  row(doc, 'تعداد نفرات', String(d.passengerCount));
  row(doc, 'مبدا', d.origin);
  row(doc, 'نوع وسیله نقلیه', d.transport);
  row(doc, 'خدمات', d.services.join('، '));
  section(doc, 'مسافران');
  d.passengers.forEach((p) => doc.font('regular').fontSize(11).text(rtl(p), { align: 'right' }));
  doc.moveDown();
  doc.image(d.qr, doc.page.width / 2 - 70, doc.y, { width: 140 });
  doc.moveDown(10);
  doc.font('regular').fontSize(10).text(d.code, { align: 'center' });
  doc.moveDown().font('bold').fontSize(12).text(rtl('سفری بی خطر برایتان آرزو مندیم'), { align: 'center' });
  doc.fontSize(10).text(rtl('تور گردشگری سپنتا'), { align: 'center' });
  doc.end();
  return done;
}

export interface InvoicePdfData {
  bookingCode: string;
  passengerName: string;
  phone: string;
  tourTitle: string;
  departureDate: Date;
  passengerCount: number;
  pricePerPerson: number;
  totalToman: number;
  paidToman: number;
  payments: Array<{ date: Date; amountToman: number; description: string; method: string }>;
}

export function buildInvoicePdf(d: InvoicePdfData): Promise<Buffer> {
  const doc = create();
  const done = collect(doc);
  title(doc, 'فاکتور');
  row(doc, 'کد رزرو', d.bookingCode);
  row(doc, 'مسافر', d.passengerName);
  row(doc, 'تلفن همراه', d.phone);
  row(doc, 'تور', d.tourTitle);
  row(doc, 'تاریخ حرکت', formatDate(d.departureDate));
  section(doc, 'اقلام');
  row(doc, 'تعداد نفرات', String(d.passengerCount));
  row(doc, 'قیمت هر نفر (تومان)', formatPrice(d.pricePerPerson));
  row(doc, 'مبلغ کل (تومان)', formatPrice(d.totalToman));
  row(doc, 'مبلغ پرداخت شده (تومان)', formatPrice(d.paidToman));
  row(doc, 'مانده (تومان)', formatPrice(d.totalToman - d.paidToman));
  section(doc, 'پرداخت ها');
  d.payments.forEach((p) => row(doc, `${formatDate(p.date)} - ${p.description}`, formatPrice(p.amountToman)));
  doc.end();
  return done;
}
