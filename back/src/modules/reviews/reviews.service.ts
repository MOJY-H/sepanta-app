import { Types } from 'mongoose';
import { AppError } from '../../utils/AppError.js';
import { messages } from '../../config/labels.js';
import { paginate } from '../../utils/http.js';
import { Tour } from '../tours/tour.model.js';
import { User } from '../users/user.model.js';
import { Review } from './review.model.js';

export async function listReviews(tourId: string, q: { page: number; limit: number }) {
  const p = paginate(q);
  const filter = { tourId: new Types.ObjectId(tourId), isApproved: true };
  const [rows, total] = await Promise.all([Review.find(filter).sort({ createdAt: -1 }).skip(p.skip).limit(p.limit).lean(), Review.countDocuments(filter)]);
  const users = await User.find({ _id: { $in: rows.map((r) => r.userId) } }).select('fullName avatarUrl').lean();
  const byId = new Map(users.map((u) => [u._id.toString(), u]));
  const items = rows.map((r) => ({
    id: r._id.toString(),
    rating: r.rating,
    comment: r.comment,
    createdAt: r.createdAt,
    user: { fullName: byId.get(r.userId.toString())?.fullName ?? null, avatarUrl: byId.get(r.userId.toString())?.avatarUrl ?? null },
  }));
  return { items, p, total };
}

export async function createReview(userId: string, tourId: string, input: { rating: number; comment: string }) {
  if (!(await Tour.exists({ _id: tourId, isDeleted: false }))) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  try {
    await Review.create({ userId, tourId, rating: input.rating, comment: input.comment });
  } catch (err) {
    if ((err as { code?: number }).code === 11000) throw AppError.conflict('REVIEW_EXISTS', messages.reviewExists);
    throw err;
  }
  const [stats] = await Review.aggregate<{ avg: number; n: number }>([
    { $match: { tourId: new Types.ObjectId(tourId), isApproved: true } },
    { $group: { _id: null, avg: { $avg: '$rating' }, n: { $sum: 1 } } },
  ]);
  await Tour.updateOne({ _id: tourId }, { rating: Math.round((stats?.avg ?? 0) * 10) / 10, reviewCount: stats?.n ?? 0 });
  return { rating: input.rating, comment: input.comment };
}
