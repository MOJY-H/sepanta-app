import { cancellationTiers, minDaysAfterApproval, paymentDeadlineDays } from '../../config/business.js';

const DAY_MS = 86_400_000;

export interface Stage {
  stageId: string;
  title: string;
  amountToman: number;
  dueDate?: Date | null | undefined;
  status: 'pending' | 'paid' | 'overdue';
  paidAt?: Date | null | undefined;
  trackingCode?: string | null | undefined;
}

export function daysUntil(departure: Date, now: Date = new Date()): number {
  return Math.floor((departure.getTime() - now.getTime()) / DAY_MS);
}

export function penaltyPercentFor(daysBefore: number): number {
  const tier = cancellationTiers.find((t) => daysBefore >= t.minDays);
  return tier?.penaltyPercent ?? 100;
}

export function computePenalty(paidToman: number, penaltyPercent: number): { penaltyToman: number; refundToman: number } {
  const penaltyToman = Math.round((paidToman * penaltyPercent) / 100);
  return { penaltyToman, refundToman: paidToman - penaltyToman };
}

export function paymentStatusFor(paidToman: number, totalToman: number): 'unpaid' | 'partial' | 'paid' {
  if (paidToman <= 0) return 'unpaid';
  return paidToman >= totalToman ? 'paid' : 'partial';
}

// Deadline: 7 days before departure, but never sooner than 3 days after approval.
export function computeDueDate(departure: Date, approvedAt: Date): Date {
  const byDeparture = new Date(departure.getTime() - paymentDeadlineDays * DAY_MS);
  const earliest = new Date(approvedAt.getTime() + minDaysAfterApproval * DAY_MS);
  return byDeparture.getTime() > earliest.getTime() ? byDeparture : earliest;
}

// Paid money is applied to stages in order; a stage is paid once the cumulative amount covers it.
export function allocateSchedule<T extends Stage>(stages: T[], paidToman: number, paidAt: Date): T[] {
  let remaining = paidToman;
  return stages.map((s) => {
    if (remaining >= s.amountToman) {
      remaining -= s.amountToman;
      return { ...s, status: 'paid' as const, paidAt: s.paidAt ?? paidAt };
    }
    return { ...s, status: 'pending' as const, paidAt: null };
  });
}

export function effectiveStageStatus(stage: Stage, now: Date = new Date()): Stage['status'] {
  if (stage.status === 'pending' && stage.dueDate && stage.dueDate.getTime() < now.getTime()) return 'overdue';
  return stage.status;
}
