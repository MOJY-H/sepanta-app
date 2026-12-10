import { describe, expect, it } from 'vitest';
import { allocateSchedule, computeDueDate, computePenalty, effectiveStageStatus, paymentStatusFor, penaltyPercentFor } from './booking.logic.js';

const stage = (id: string, amountToman: number) => ({ stageId: id, title: id, amountToman, status: 'pending' as const });

describe('cancellation penalty', () => {
  it('applies tiers by days before departure', () => {
    expect(penaltyPercentFor(10)).toBe(20);
    expect(penaltyPercentFor(7)).toBe(20);
    expect(penaltyPercentFor(6)).toBe(50);
    expect(penaltyPercentFor(4)).toBe(50);
    expect(penaltyPercentFor(3)).toBe(100);
    expect(penaltyPercentFor(0)).toBe(100);
  });
  it('splits paid amount into penalty and refund', () => {
    expect(computePenalty(1_000_001, 50)).toEqual({ penaltyToman: 500_001, refundToman: 500_000 });
  });
});

describe('payment status', () => {
  it('derives unpaid/partial/paid', () => {
    expect(paymentStatusFor(0, 100)).toBe('unpaid');
    expect(paymentStatusFor(40, 100)).toBe('partial');
    expect(paymentStatusFor(100, 100)).toBe('paid');
  });
});

describe('due date', () => {
  const approved = new Date('2026-04-01T00:00:00Z');
  it('is 7 days before departure when far enough', () => {
    expect(computeDueDate(new Date('2026-05-01T00:00:00Z'), approved).toISOString()).toBe('2026-04-24T00:00:00.000Z');
  });
  it('is never sooner than 3 days after approval', () => {
    expect(computeDueDate(new Date('2026-04-05T00:00:00Z'), approved).toISOString()).toBe('2026-04-04T00:00:00.000Z');
  });
});

describe('schedule allocation', () => {
  it('marks stages paid in order by cumulative amount', () => {
    const out = allocateSchedule([stage('a', 100), stage('b', 200)], 150, new Date());
    expect(out.map((s) => s.status)).toEqual(['paid', 'pending']);
  });
  it('flags past-due pending stages as overdue', () => {
    expect(effectiveStageStatus({ ...stage('a', 1), dueDate: new Date(Date.now() - 1000) })).toBe('overdue');
  });
});
