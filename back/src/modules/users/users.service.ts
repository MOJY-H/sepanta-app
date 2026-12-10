import { Types } from 'mongoose';
import type { z } from 'zod';
import { AppError } from '../../utils/AppError.js';
import { messages } from '../../config/labels.js';
import { deleteFile, uploadFile } from '../../utils/blob.js';
import { paginate } from '../../utils/http.js';
import { Tour } from '../tours/tour.model.js';
import { toCards, type TourLean } from '../tours/tours.service.js';
import { Favorite } from './favorite.model.js';
import { User, type UserDoc } from './user.model.js';
import type { updateMeBody } from './users.schema.js';

type UserLike = UserDoc & { id?: string; _id: Types.ObjectId };

export function serializeUser(u: UserLike) {
  return {
    id: u._id.toString(),
    fullName: u.fullName,
    phone: u.phone,
    email: u.email ?? null,
    birthDate: u.birthDate ?? null,
    avatarUrl: u.avatarUrl ?? null,
    role: u.role,
  };
}

async function findUser(id: string) {
  const user = await User.findById(id);
  if (!user) throw AppError.notFound('USER_NOT_FOUND', messages.userNotFound);
  return user;
}

export async function getMe(userId: string) {
  return serializeUser(await findUser(userId));
}

export async function updateMe(userId: string, input: z.infer<typeof updateMeBody>) {
  const user = await findUser(userId);
  if (input.fullName !== undefined) user.fullName = input.fullName;
  if (input.birthDate !== undefined) user.birthDate = input.birthDate ?? undefined;
  if (input.email !== undefined) user.email = input.email === '' ? undefined : input.email;
  await user.save();
  return serializeUser(user);
}

export async function setAvatar(userId: string, file: Express.Multer.File) {
  const user = await findUser(userId);
  const ext = file.mimetype === 'image/png' ? 'png' : 'jpg';
  const url = await uploadFile('avatars', `${userId}.${ext}`, file.buffer, file.mimetype);
  const old = user.avatarUrl;
  user.avatarUrl = url;
  await user.save();
  if (old) await deleteFile(old);
  return serializeUser(user);
}

export async function listFavorites(userId: string, q: { page: number; limit: number }) {
  const p = paginate(q);
  const filter = { userId: new Types.ObjectId(userId) };
  const [favs, total] = await Promise.all([
    Favorite.find(filter).sort({ createdAt: -1 }).skip(p.skip).limit(p.limit).lean(),
    Favorite.countDocuments(filter),
  ]);
  const tours = await Tour.find({ _id: { $in: favs.map((f) => f.tourId) }, isDeleted: false }).lean<TourLean[]>();
  const order = new Map(favs.map((f, i) => [f.tourId.toString(), i]));
  tours.sort((a, b) => (order.get(a._id.toString()) ?? 0) - (order.get(b._id.toString()) ?? 0));
  const cards = (await toCards(tours, userId)).map((c) => ({ ...c, isFavorite: true }));
  return { items: cards, p, total };
}

export async function addFavorite(userId: string, tourId: string): Promise<void> {
  if (!(await Tour.exists({ _id: tourId, isDeleted: false }))) throw AppError.notFound('TOUR_NOT_FOUND', messages.notFound);
  await Favorite.updateOne({ userId, tourId }, { $setOnInsert: { userId, tourId } }, { upsert: true });
}

export async function removeFavorite(userId: string, tourId: string): Promise<void> {
  await Favorite.deleteOne({ userId, tourId });
}
