import { connectDb, disconnectDb } from './config/db.js';
import { redis } from './config/redis.js';
import { Settings } from './modules/settings/settings.model.js';
import { Tour, TourDate } from './modules/tours/tour.model.js';
import { nextTourCode, slugify, syncTourFullStatus } from './modules/tours/tours.service.js';
import { User } from './modules/users/user.model.js';
import { logger } from './utils/logger.js';

const DAY = 86_400_000;
const sampleTours = [
  { title: 'شیراز و تخت جمشید', type: 'domestic', origin: 'تهران', destination: 'شیراز', days: 4, price: 8_500_000, stars: 4 },
  { title: 'جزیره کیش', type: 'domestic', origin: 'تهران', destination: 'کیش', days: 3, price: 6_900_000, stars: 5 },
  { title: 'استانبول', type: 'foreign', origin: 'تهران', destination: 'استانبول', days: 6, price: 32_000_000, stars: 4 },
  { title: 'رامسر', type: 'domestic', origin: 'تهران', destination: 'رامسر', days: 3, price: 5_200_000, stars: 4 },
  { title: 'ارمنستان', type: 'foreign', origin: 'تهران', destination: 'ایروان', days: 5, price: 27_000_000, stars: 4 },
  { title: 'دبی', type: 'foreign', origin: 'تهران', destination: 'دبی', days: 5, price: 41_000_000, stars: 5 },
] as const;

async function main(): Promise<void> {
  await connectDb();
  await User.updateOne({ phone: '09120000000' }, { $setOnInsert: { fullName: 'مدیر سپنتا', role: 'admin' } }, { upsert: true });
  await User.updateOne({ phone: '09121111111' }, { $setOnInsert: { fullName: 'کاربر تست', role: 'user' } }, { upsert: true });
  if ((await Settings.countDocuments()) === 0) await Settings.create({});

  if ((await Tour.countDocuments()) === 0) {
    for (const [i, t] of sampleTours.entries()) {
      const code = await nextTourCode();
      const tour = await Tour.create({
        code,
        title: t.title,
        slug: slugify(t.title, code),
        type: t.type,
        origin: t.origin,
        destination: t.destination,
        durationDays: t.days,
        durationNights: t.days - 1,
        capacity: 20,
        shortDescription: `تور ${t.title}`,
        description: `برنامه کامل تور ${t.title} با اقامت و راهنما.`,
        hotelStars: t.stars,
        services: ['accommodation', 'transfer', 'guide'],
        pricePerPersonToman: t.price,
        status: 'active',
        isFeatured: i < 3,
        featuredOrder: i < 3 ? i + 1 : 0,
      });
      await TourDate.insertMany(
        [14, 35, 60].map((offset) => ({
          tourId: tour._id,
          departureDate: new Date(Date.now() + offset * DAY),
          returnDate: new Date(Date.now() + (offset + t.days) * DAY),
          capacity: 20,
          seatsLeft: 20,
        })),
      );
      await syncTourFullStatus(tour._id);
    }
  }
  logger.info('Seed complete (admin 09120000000, user 09121111111)');
  await disconnectDb();
  redis.disconnect();
}

main().catch((err: unknown) => {
  logger.fatal({ err }, 'Seed failed');
  process.exit(1);
});
