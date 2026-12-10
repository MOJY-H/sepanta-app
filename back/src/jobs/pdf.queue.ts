import { Queue, Worker } from 'bullmq';
import { createQueueConnection } from '../config/redis.js';
import { logger } from '../utils/logger.js';

interface TicketJob {
  bookingId: string;
}

const QUEUE_NAME = 'pdf';
const queue = new Queue<TicketJob>(QUEUE_NAME, {
  connection: createQueueConnection(),
  defaultJobOptions: { attempts: 3, backoff: { type: 'exponential', delay: 2000 }, removeOnComplete: 100, removeOnFail: 500 },
});

export const enqueueTicketPdf = (bookingId: string) => queue.add('ticket', { bookingId }, { jobId: `ticket-${bookingId}` });

// The handler is injected from server.ts to avoid a circular import with the bookings module.
export function startPdfWorker(handler: (bookingId: string) => Promise<void>): Worker<TicketJob> {
  const worker = new Worker<TicketJob>(QUEUE_NAME, (job) => handler(job.data.bookingId), {
    connection: createQueueConnection(),
    concurrency: 2,
  });
  worker.on('failed', (job, err) => logger.error({ err, jobId: job?.id }, 'PDF job failed'));
  return worker;
}

export const closePdfQueue = () => queue.close();
