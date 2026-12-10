import { env } from './env.js';

// Cancellation tiers (D2). Checked top to bottom; first match wins.
export const cancellationTiers: ReadonlyArray<{ minDays: number; penaltyPercent: number }> = [
  { minDays: 7, penaltyPercent: 20 },
  { minDays: 4, penaltyPercent: 50 },
  { minDays: 0, penaltyPercent: 100 },
];

export const paymentDeadlineDays = env.PAYMENT_DEADLINE_DAYS;
export const minDaysAfterApproval = 3;
export const maxTourImages = 6;

export const otpConfig = {
  length: 4,
  ttlSeconds: 120,
  maxTries: 5,
  maxSends: 3,
  sendWindowSeconds: 600,
} as const;

export const tokenConfig = {
  accessTtlSeconds: 15 * 60,
  refreshTtlSeconds: 30 * 24 * 60 * 60,
} as const;
