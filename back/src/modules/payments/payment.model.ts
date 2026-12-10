import { Schema, model } from 'mongoose';

export const paymentMethods = ['card_to_card', 'cash', 'bank_transfer', 'online_gateway', 'other'] as const;

const paymentSchema = new Schema(
  {
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    tourId: { type: Schema.Types.ObjectId, ref: 'Tour', required: true },
    amountToman: { type: Number, required: true, min: 1 },
    description: { type: String, default: 'پرداخت' },
    stageId: { type: String },
    method: { type: String, enum: paymentMethods, default: 'card_to_card' },
    trackingCode: { type: String },
    paidAt: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'rejected'], default: 'pending' },
    recordedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    adminNote: { type: String },
  },
  { timestamps: true },
);
paymentSchema.index({ paidAt: 1 });
paymentSchema.index({ bookingId: 1 });

export const Payment = model('Payment', paymentSchema);
