// Dates are stored as local 'YYYY-MM-DD' keys (no time, no timezone).
// 'YYYY-MM-DD' strings sort and compare correctly as plain strings.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Converts a Date into a local 'YYYY-MM-DD' key. */
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

/** Returns true for real calendar dates only (rejects e.g. '2026-02-30'). */
export function isValidDateKey(key: string): boolean {
  const match = DATE_KEY_PATTERN.exec(key);
  if (!match) {
    return false;
  }
  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

/** Converts a 'YYYY-MM-DD' key into a Date at local midnight. */
export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function isFutureDateKey(key: string, today: string = todayKey()): boolean {
  return key > today;
}

/** 'Dec 3' — used in lists. */
export function formatShortDate(key: string): string {
  const [, month, day] = key.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

/** 'Dec 3, 2026' — used in details and the form. */
export function formatLongDate(key: string): string {
  const [year, month, day] = key.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

// Months are 'YYYY-MM' keys: the first 7 characters of a date key.

/** '2026-12-03' -> '2026-12' */
export function toMonthKey(dateKey: string): string {
  return dateKey.slice(0, 7);
}

/** Moves a month key forward or back, e.g. ('2026-01', -1) -> '2025-12'. */
export function shiftMonthKey(monthKey: string, offset: number): string {
  const [year, month] = monthKey.split('-').map(Number);
  // Date handles the change of year when the month goes below 0 or above 11.
  return toMonthKey(toDateKey(new Date(year, month - 1 + offset, 1)));
}

/** 'December 2026' — used in statistics. */
export function formatMonth(monthKey: string): string {
  const [year, month] = monthKey.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}
