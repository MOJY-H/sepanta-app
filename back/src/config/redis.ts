import { Redis } from 'ioredis';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

export const redis = new Redis(env.REDIS_URL, { lazyConnect: false });
redis.on('error', (err: Error) => logger.error({ err }, 'Redis error'));

// BullMQ requires maxRetriesPerRequest = null on its connections.
export function createQueueConnection(): Redis {
  return new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });
}
