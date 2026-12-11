import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { pinoHttp } from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { docsEnabled, env } from './config/env.js';
import { redis } from './config/redis.js';
import { swaggerSpec } from './config/swagger.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import { globalLimiter } from './middlewares/rateLimit.js';
import { uploadsDir } from './utils/blob.js';
import { logger } from './utils/logger.js';
import { adminRouter } from './modules/admin/admin.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { bookingsRouter } from './modules/bookings/bookings.routes.js';
import { reviewsRouter } from './modules/reviews/reviews.routes.js';
import { settingsRouter } from './modules/settings/settings.routes.js';
import { toursRouter } from './modules/tours/tours.routes.js';
import { usersRouter } from './modules/users/users.routes.js';

export function createApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);

  if (docsEnabled) {
    app.get('/docs-json', (_req, res) => {
      res.json(swaggerSpec);
    });
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  }

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
  app.use(pinoHttp({ logger, autoLogging: { ignore: (req) => req.url === '/api/health' } }));
  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());
  app.use('/uploads', express.static(uploadsDir));

  /**
   * @openapi
   * /health:
   *   get:
   *     tags: [Health]
   *     summary: وضعیت سرویس، MongoDB و Redis
   *     responses: { 200: { description: سالم }, 503: { description: یکی از سرویس ها در دسترس نیست } }
   */
  app.get('/api/health', async (_req, res) => {
    const mongo = mongoose.connection.readyState === 1;
    const redisOk = await redis.ping().then(() => true, () => false);
    res.status(mongo && redisOk ? 200 : 503).json({ data: { status: mongo && redisOk ? 'ok' : 'degraded', mongo, redis: redisOk, uptime: process.uptime() } });
  });

  app.use('/api', globalLimiter);
  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/tours', toursRouter);
  app.use('/api/tours', reviewsRouter);
  app.use('/api/settings', settingsRouter);
  app.use('/api/bookings', bookingsRouter);
  app.use('/api/admin', adminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
