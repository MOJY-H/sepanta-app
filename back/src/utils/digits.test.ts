import { describe, expect, it } from 'vitest';
import { toEnglishDigits, toPersianDigits } from './digits.js';
import { jalaliMonthLength, toJalali } from './jalali.js';

describe('digits', () => {
  it('converts both ways', () => {
    expect(toEnglishDigits('۰۹۱۲٣')).toBe('09123');
    expect(toPersianDigits(1405)).toBe('۱۴۰۵');
  });
});

describe('jalali', () => {
  it('maps Nowruz 1405', () => {
    expect(toJalali(new Date('2026-03-21T12:00:00Z'))).toMatchObject({ year: 1405, month: 1, day: 1 });
  });
  it('knows month lengths', () => {
    expect(jalaliMonthLength(1405, 1)).toBe(31);
    expect(jalaliMonthLength(1405, 12)).toBe(29);
  });
});
