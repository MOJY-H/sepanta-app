import { Queue, Worker } from 'bullmq';
import { createQueueConnection } from '../config/redis.js';
import { sendOtpSms, sendTextSms } from '../utils/smsir.js';
import { logger } from '../utils/logger.js';

type SmsJob = { kind: 'otp'; phone: string; code: string } | { kind: 'text'; phone: string; text: string };

const QUEUE_NAME = 'sms';
const queue = new Queue<SmsJob>(QUEUE_NAME, {
  connection: createQueueConnection(),
  defaultJobOptions: { attempts: 3, backoff: { type: 'exponential', delay: 2000 }, removeOnComplete: 100, removeOnFail: 500 },
});

export const enqueueOtp = (phone: string, code: string) => queue.add('otp', { kind: 'otp', phone, code });
export const enqueueSms = (phone: string, text: string) => queue.add('text', { kind: 'text', phone, text });

export function startSmsWorker(): Worker<SmsJob> {
  const worker = new Worker<SmsJob>(
    QUEUE_NAME,
    async (job) => {
      if (job.data.kind === 'otp') await sendOtpSms(job.data.phone, job.data.code);
      else await sendTextSms(job.data.phone, job.data.text);
    },
    { connection: createQueueConnection(), concurrency: 5 },
  );
  worker.on('failed', (job, err) => logger.error({ err, jobId: job?.id }, 'SMS job failed'));
  return worker;
}

export const closeSmsQueue = () => queue.close();
