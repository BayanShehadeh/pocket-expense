import { useMemo } from 'react';

import type { Transaction, TransactionSummary } from '../types/transaction';
import { calculateSummary, getRecentTransactions } from '../utils/transactions';
import { useTransactions } from './useTransactions';

export interface TransactionSummaryResult extends TransactionSummary {
  /** Up to five latest transactions, newest first. */
  recentTransactions: Transaction[];
}

/**
 * Dashboard data derived from the saved transactions.
 * The calculation itself lives in utils/transactions.ts; this hook only memoizes it.
 */
export function useTransactionSummary(): TransactionSummaryResult {
  const { transactions } = useTransactions();

  return useMemo(
    () => ({
      ...calculateSummary(transactions),
      recentTransactions: getRecentTransactions(transactions),
    }),
    [transactions],
  );
}
