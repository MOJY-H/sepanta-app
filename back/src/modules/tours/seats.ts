import type { ClientSession, Types } from 'mongoose';
import { TourDate } from './tour.model.js';

// Single atomic update so the last seat can never be sold twice.
export async function reserveSeats(tourDateId: Types.ObjectId | string, n: number, session?: ClientSession): Promise<boolean> {
  const res = await TourDate.updateOne(
    { _id: tourDateId, isCancelled: false, seatsLeft: { $gte: n } },
    { $inc: { seatsLeft: -n } },
    session ? { session } : {},
  );
  return res.modifiedCount === 1;
}

export async function releaseSeats(tourDateId: Types.ObjectId | string, n: number, session?: ClientSession): Promise<void> {
  await TourDate.updateOne(
    { _id: tourDateId },
    [{ $set: { seatsLeft: { $min: ['$capacity', { $add: ['$seatsLeft', n] }] } } }],
    session ? { session } : {},
  );
}
