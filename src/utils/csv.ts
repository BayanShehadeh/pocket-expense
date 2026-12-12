import { getCategoryLabel } from '../constants/categories';
import type { Transaction } from '../types/transaction';
import { centsToInputString } from './money';
import { sortNewestFirst } from './transactions';

const HEADER = ['Date', 'Title', 'Type', 'Category', 'Amount', 'Currency', 'Description'];

/** Tells Excel that the file is UTF-8, so Arabic and other non-English text is shown correctly. */
const UTF8_BOM = '\uFEFF';

/** Text typed by the user. Excel runs cells that start with = + - @ as formulas, so "'" is added. */
function toSafeText(text: string): string {
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
}

/** Quotes a value that contains a comma, a quote or a line break. Quotes inside are doubled. */
function escapeValue(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/** All transactions as CSV text, newest first. Amounts are positive: see the Type column. */
export function buildCsv(transactions: readonly Transaction[], currencyCode: string): string {
  const rows = sortNewestFirst(transactions).map((transaction) => [
    transaction.date,
    toSafeText(transaction.title),
    transaction.type === 'income' ? 'Income' : 'Expense',
    toSafeText(getCategoryLabel(transaction.category)),
    centsToInputString(transaction.amountCents),
    currencyCode,
    toSafeText(transaction.description ?? ''),
  ]);
  const lines = [HEADER, ...rows].map((row) => row.map(escapeValue).join(','));
  return UTF8_BOM + lines.join('\r\n');
}
