import { Schema, model } from 'mongoose';

const cancellationSchema = new Schema(
  {
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    tourId: { type: Schema.Types.ObjectId, ref: 'Tour', required: true },
    requestedAt: { type: Date, default: Date.now },
    cancelledAt: { type: Date },
    reason: { type: String, required: true },
    requestedBy: { type: String, enum: ['user', 'admin', 'tour_emergency'], required: true },
    status: { type: String, enum: ['under_review', 'approved', 'rejected'], default: 'under_review' },
    penaltyPercent: { type: Number, default: 0, min: 0, max: 100 },
    penaltyToman: { type: Number, default: 0 },
    requestedRefundToman: { type: Number, default: 0 },
    refundedToman: { type: Number, default: 0 },
    adminNote: { type: String },
  },
  { timestamps: true },
);
cancellationSchema.index({ bookingId: 1, status: 1 });

export const Cancellation = model('Cancellation', cancellationSchema);
