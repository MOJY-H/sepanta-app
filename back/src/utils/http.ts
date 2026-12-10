import type { Response } from 'express';
import { z } from 'zod';
import { toEnglishDigits } from './digits.js';

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export interface Pagination {
  page: number;
  limit: number;
  skip: number;
}

export function paginate(q: { page: number; limit: number }): Pagination {
  return { page: q.page, limit: q.limit, skip: (q.page - 1) * q.limit };
}

export function sendList<T>(res: Response, data: T[], p: Pagination, total: number): void {
  res.json({ data, meta: { page: p.page, limit: p.limit, total } });
}

// Reusable Zod pieces. Persian/Arabic digits are converted before validation.
const digitsPreprocess = (v: unknown): unknown => (typeof v === 'string' ? toEnglishDigits(v.trim()) : v);

export const phoneSchema = z.preprocess(digitsPreprocess, z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'));
export const nationalIdSchema = z.preprocess(digitsPreprocess, z.string().regex(/^\d{10}$/, 'کد ملی معتبر نیست'));
export const amountSchema = z.preprocess(digitsPreprocess, z.coerce.number().int().positive());
export const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'شناسه معتبر نیست');
export const dateSchema = z.coerce.date();
export const trimmed = (max: number) => z.string().trim().min(1).max(max);

export function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
