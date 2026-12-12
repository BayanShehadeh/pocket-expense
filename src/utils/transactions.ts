// Pure functions over transaction lists. They never mutate their input.
import type {
  Transaction,
  TransactionFilters,
  TransactionSummary,
} from '../types/transaction';
import { toMonthKey } from './date';

export const RECENT_TRANSACTIONS_LIMIT = 5;

/** Totals in cents: income, expenses and balance (income - expenses). */
export function calculateSummary(transactions: readonly Transaction[]): TransactionSummary {
  let incomeCents = 0;
  let expenseCents = 0;
  for (const transaction of transactions) {
    if (transaction.type === 'income') {
      incomeCents += transaction.amountCents;
    } else {
      expenseCents += transaction.amountCents;
    }
  }
  return { incomeCents, expenseCents, balanceCents: incomeCents - expenseCents };
}

/** Transactions of one month ('YYYY-MM'). */
export function filterByMonth(
  transactions: readonly Transaction[],
  monthKey: string,
): Transaction[] {
  return transactions.filter((transaction) => toMonthKey(transaction.date) === monthKey);
}

/** Newest date first; same date -> most recently created first. */
export function compareNewestFirst(a: Transaction, b: Transaction): number {
  if (a.date !== b.date) {
    return a.date < b.date ? 1 : -1;
  }
  if (a.createdAt !== b.createdAt) {
    return a.createdAt < b.createdAt ? 1 : -1;
  }
  return 0;
}

export function sortNewestFirst(transactions: readonly Transaction[]): Transaction[] {
  return [...transactions].sort(compareNewestFirst);
}

export function getRecentTransactions(
  transactions: readonly Transaction[],
  limit: number = RECENT_TRANSACTIONS_LIMIT,
): Transaction[] {
  return sortNewestFirst(transactions).slice(0, limit);
}

/** Case-insensitive title search combined with the type filter. Result is sorted newest first. */
export function filterTransactions(
  transactions: readonly Transaction[],
  { query, type }: TransactionFilters,
): Transaction[] {
  const normalizedQuery = query.trim().toLowerCase();
  return sortNewestFirst(transactions).filter((transaction) => {
    const matchesType = type === 'all' || transaction.type === type;
    const matchesQuery =
      normalizedQuery === '' || transaction.title.toLowerCase().includes(normalizedQuery);
    return matchesType && matchesQuery;
  });
}

export function hasActiveFilters({ query, type }: TransactionFilters): boolean {
  return query.trim() !== '' || type !== 'all';
}
