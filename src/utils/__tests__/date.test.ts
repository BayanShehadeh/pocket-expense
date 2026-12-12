import {
  formatLongDate,
  formatMonth,
  formatShortDate,
  isFutureDateKey,
  isValidDateKey,
  parseDateKey,
  shiftMonthKey,
  toDateKey,
  toMonthKey,
} from '../date';

describe('date keys', () => {
  it('uses the local date, even right before and after midnight', () => {
    expect(toDateKey(new Date(2026, 11, 3, 0, 0, 1))).toBe('2026-12-03');
    expect(toDateKey(new Date(2026, 11, 3, 23, 59, 59))).toBe('2026-12-03');
  });

  it('converts to a Date and back without changing the day', () => {
    expect(toDateKey(parseDateKey('2026-01-05'))).toBe('2026-01-05');
  });
});

describe('isValidDateKey', () => {
  it.each(['2026-12-03', '2028-02-29'])('accepts %s', (key) => {
    expect(isValidDateKey(key)).toBe(true);
  });

  it.each(['', '2026-02-30', '2026-02-29', '2026-13-01', '2026-1-5', '03/12/2026'])(
    'rejects "%s"',
    (key) => {
      expect(isValidDateKey(key)).toBe(false);
    },
  );
});

describe('isFutureDateKey', () => {
  const today = '2026-12-31';

  it('allows today and past dates', () => {
    expect(isFutureDateKey('2026-12-31', today)).toBe(false);
    expect(isFutureDateKey('2026-12-30', today)).toBe(false);
  });

  it('detects future dates, including the next year', () => {
    expect(isFutureDateKey('2027-01-01', today)).toBe(true);
  });
});

describe('month keys', () => {
  it('takes the month from a date', () => {
    expect(toMonthKey('2026-12-03')).toBe('2026-12');
  });

  it.each([
    ['2026-12', -1, '2026-11'],
    ['2026-01', -1, '2025-12'],
    ['2026-12', 1, '2027-01'],
  ])('moves %s by %d to %s', (month, offset, expected) => {
    expect(shiftMonthKey(month, offset)).toBe(expected);
  });

  it('formats the month name and year', () => {
    expect(formatMonth('2026-01')).toBe('January 2026');
    expect(formatMonth('2026-12')).toBe('December 2026');
  });
});

describe('date formatting', () => {
  it('formats short and long dates', () => {
    expect(formatShortDate('2026-12-03')).toBe('Dec 3');
    expect(formatLongDate('2026-12-03')).toBe('Dec 3, 2026');
  });
});
