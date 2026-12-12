import type { TransactionType } from '../types/transaction';

/** 999,999,999.99 */
export const MAX_AMOUNT_CENTS = 99_999_999_999;

const MAX_WHOLE_DIGITS = 9;

export type AmountParseError = 'empty' | 'invalid' | 'not-positive' | 'too-many-decimals' | 'too-large';

export type AmountParseResult = { ok: true; cents: number } | { ok: false; error: AmountParseError };

/**
 * Converts raw amount input (e.g. "80", "80.5", "80,50") into integer cents.
 * Accepts "." or "," as decimal separator and at most 2 decimal places.
 */
export function parseAmountInput(input: string): AmountParseResult {
  let text = input.trim();
  if (text === '') {
    return { ok: false, error: 'empty' };
  }

  // Allow a single comma as decimal separator (e.g. "80,50").
  if (!text.includes('.')) {
    text = text.replace(',', '.');
  }

  const match = /^([-+]?)(\d*)(?:\.(\d*))?$/.exec(text);
  if (!match) {
    return { ok: false, error: 'invalid' };
  }

  const [, sign, wholeDigits, fractionDigits = ''] = match;
  if (wholeDigits === '' && fractionDigits === '') {
    return { ok: false, error: 'invalid' };
  }
  if (fractionDigits.length > 2) {
    return { ok: false, error: 'too-many-decimals' };
  }

  const whole = wholeDigits.replace(/^0+/, '');
  if (whole.length > MAX_WHOLE_DIGITS) {
    return { ok: false, error: sign === '-' ? 'not-positive' : 'too-large' };
  }

  const cents = Number(whole || '0') * 100 + Number(fractionDigits.padEnd(2, '0'));
  if (sign === '-' || cents === 0) {
    return { ok: false, error: 'not-positive' };
  }
  if (cents > MAX_AMOUNT_CENTS) {
    return { ok: false, error: 'too-large' };
  }

  return { ok: true, cents };
}

/** Converts cents into a string for the amount input, e.g. 8000 -> "80.00". */
export function centsToInputString(cents: number): string {
  const whole = Math.trunc(cents / 100);
  const fraction = Math.abs(cents % 100);
  return `${whole}.${String(fraction).padStart(2, '0')}`;
}

function formatAbsolute(cents: number, symbol: string): string {
  const absolute = Math.abs(Math.round(cents));
  const whole = Math.trunc(absolute / 100);
  const fraction = absolute % 100;
  const wholeWithSeparators = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  // Letter symbols need a space: "$80.00" but "SAR 80.00" (non-breaking, so it never wraps).
  const prefix = /[A-Za-z]$/.test(symbol) ? `${symbol}\u00A0` : symbol;
  return `${prefix}${wholeWithSeparators}.${String(fraction).padStart(2, '0')}`;
}

/** Formats cents with a currency symbol, e.g. 182000 -> "$1,820.00", -500 -> "-$5.00". */
export function formatMoney(cents: number, symbol: string): string {
  const absolute = formatAbsolute(cents, symbol);
  return cents < 0 ? `-${absolute}` : absolute;
}

/** Formats a transaction amount with its sign, e.g. "+$2,000.00" or "-$80.00". */
export function formatSignedAmount(cents: number, type: TransactionType, symbol: string): string {
  const sign = type === 'income' ? '+' : '-';
  return `${sign}${formatAbsolute(cents, symbol)}`;
}

/** Formats a difference with its sign, e.g. "+$1,835.00", "-$50.00" or "$0.00". */
export function formatDifference(cents: number, symbol: string): string {
  return cents > 0 ? `+${formatMoney(cents, symbol)}` : formatMoney(cents, symbol);
}
