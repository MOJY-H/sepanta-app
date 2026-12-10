import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

export async function connectDb(): Promise<void> {
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.MONGODB_URI);
  logger.info('MongoDB connected');
}

export async function disconnectDb(): Promise<void> {
  await mongoose.disconnect();
}

// Uses a transaction when the server supports it (replica set); otherwise runs without one.
export async function withTx<T>(fn: (session: mongoose.ClientSession | undefined) => Promise<T>): Promise<T> {
  const session = await mongoose.startSession();
  try {
    let result: T | undefined;
    await session.withTransaction(async () => {
      result = await fn(session);
    });
    return result as T;
  } catch (err) {
    if (err instanceof Error && /replica set|Transaction numbers/i.test(err.message)) {
      return fn(undefined);
    }
    throw err;
  } finally {
    await session.endSession();
  }
}
