import { Schema, model, type InferSchemaType } from 'mongoose';
import { tourServices } from '../tours/tour.model.js';

export const bookingStatuses = ['pending_review', 'approved', 'awaiting_payment', 'completed', 'cancelled'] as const;

const passengerSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    gender: { type: String, enum: ['female', 'male'], required: true },
    nationalId: { type: String, required: true },
    passportNumber: { type: String },
    birthDate: { type: Date, required: true },
    type: { type: String, default: 'adult' },
  },
  { _id: false },
);

const stageSchema = new Schema(
  {
    stageId: { type: String, required: true },
    title: { type: String, required: true },
    amountToman: { type: Number, required: true, min: 0 },
    dueDate: { type: Date },
    status: { type: String, enum: ['pending', 'paid', 'overdue'], default: 'pending' },
    paidAt: { type: Date },
    trackingCode: { type: String },
  },
  { _id: false },
);

const bookingSchema = new Schema(
  {
    code: { type: String, required: true, unique: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    tourId: { type: Schema.Types.ObjectId, ref: 'Tour', required: true },
    tourDateId: { type: Schema.Types.ObjectId, ref: 'TourDate', required: true },
    passengerCount: { type: Number, required: true, min: 1 },
    passengers: { type: [passengerSchema], default: [] },
    paymentSchedule: { type: [stageSchema], default: [] },
    origin: { type: String },
    services: [{ type: String, enum: tourServices }],
    totalToman: { type: Number, required: true, min: 0 },
    paidToman: { type: Number, default: 0, min: 0 },
    paymentStatus: { type: String, enum: ['unpaid', 'partial', 'paid'], default: 'unpaid' },
    status: { type: String, enum: bookingStatuses, default: 'pending_review' },
    termsAccepted: { type: Boolean, required: true },
    adminNote: { type: String },
    approvedAt: { type: Date },
  },
  { timestamps: true },
);
bookingSchema.index({ userId: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ tourDateId: 1 });

export type BookingDoc = InferSchemaType<typeof bookingSchema>;
export const Booking = model('Booking', bookingSchema);

const ticketSchema = new Schema(
  {
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true, unique: true },
    code: { type: String, required: true, unique: true },
    qrDataUrl: { type: String, required: true },
    pdfUrl: { type: String },
    issuedAt: { type: Date, default: Date.now },
  },
  { timestamps: false },
);

export const Ticket = model('Ticket', ticketSchema);
