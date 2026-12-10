import { Schema, model, type InferSchemaType } from 'mongoose';

export const tourServices = ['accommodation', 'transfer', 'guide', 'insurance', 'flight'] as const;
export const tourStatuses = ['active', 'draft', 'inactive', 'full'] as const;

const tourSchema = new Schema(
  {
    code: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    type: { type: String, enum: ['domestic', 'foreign'], required: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    durationDays: { type: Number, required: true, min: 1 },
    durationNights: { type: Number, required: true, min: 0 },
    capacity: { type: Number, required: true, min: 1 },
    shortDescription: { type: String, default: '' },
    description: { type: String, default: '' },
    itinerary: { type: String, default: '' },
    rules: { type: String, default: '' },
    cancellationPolicy: { type: String, default: '' },
    requiredDocuments: { type: String, default: '' },
    insurance: { type: String, default: '' },
    liability: { type: String, default: '' },
    programChanges: { type: String, default: '' },
    checkInOut: { type: String, default: '' },
    facilities: {
      hotel: { type: String, default: '' },
      meals: { type: String, default: '' },
      guide: { type: String, default: '' },
      transport: { type: String, default: '' },
    },
    hotelStars: { type: Number, min: 0, max: 5 },
    services: [{ type: String, enum: tourServices }],
    pricePerPersonToman: { type: Number, required: true, min: 0 },
    coverImage: { type: String },
    images: { type: [String], default: [], validate: (v: string[]) => v.length <= 6 },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    status: { type: String, enum: tourStatuses, default: 'draft' },
    isFeatured: { type: Boolean, default: false },
    featuredOrder: { type: Number, default: 0 },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);
tourSchema.index({ type: 1 });
tourSchema.index({ status: 1 });
tourSchema.index({ title: 'text' });

export type TourDoc = InferSchemaType<typeof tourSchema>;
export const Tour = model('Tour', tourSchema);

const tourDateSchema = new Schema(
  {
    tourId: { type: Schema.Types.ObjectId, ref: 'Tour', required: true },
    departureDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    capacity: { type: Number, required: true, min: 1 },
    seatsLeft: { type: Number, required: true, min: 0 },
    isCancelled: { type: Boolean, default: false },
  },
  { timestamps: true },
);
tourDateSchema.index({ tourId: 1, departureDate: 1 });

export type TourDateDoc = InferSchemaType<typeof tourDateSchema>;
export const TourDate = model('TourDate', tourDateSchema);
