import { createApp } from './app.js';
import { env } from './config/env.js';
import { connectDb, disconnectDb } from './config/db.js';
import { redis } from './config/redis.js';
import { closePdfQueue, startPdfWorker } from './jobs/pdf.queue.js';
import { closeSmsQueue, startSmsWorker } from './jobs/sms.queue.js';
import { generateTicketPdf } from './modules/bookings/ticket.service.js';
import { logger } from './utils/logger.js';

async function main(): Promise<void> {
  await connectDb();
  const workers = [startSmsWorker(), startPdfWorker(generateTicketPdf)];
  const server = createApp().listen(env.PORT, () => {
    logger.info(`Sepanta API listening on :${env.PORT} (${env.NODE_ENV})`);
    if (env.NODE_ENV !== 'production') logger.info(`Swagger docs: ${env.API_PUBLIC_URL}/docs`);
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info({ signal }, 'Shutting down');
    server.close();
    await Promise.all(workers.map((w) => w.close()));
    await Promise.all([closeSmsQueue(), closePdfQueue()]);
    await disconnectDb();
    redis.disconnect();
    process.exit(0);
  };
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

main().catch((err: unknown) => {
  logger.fatal({ err }, 'Failed to start');
  process.exit(1);
});
