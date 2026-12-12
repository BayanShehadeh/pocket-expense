import { useMemo, useState } from 'react';

import type { CategoryTotal, TransactionSummary } from '../types/transaction';
import { shiftMonthKey, todayKey, toMonthKey } from '../utils/date';
import { calculateCategoryTotals, calculateSummary, filterByMonth } from '../utils/transactions';
import { useTransactions } from './useTransactions';

export interface MonthlyStatisticsResult extends TransactionSummary {
  /** Selected month as 'YYYY-MM'. Starts at the current month. */
  month: string;
  /** Expenses of the month by category, highest first. */
  categoryTotals: CategoryTotal[];
  /** True when the selected month has no transactions. */
  isEmpty: boolean;
  /** False on the current month, because transactions cannot be in the future. */
  canGoNext: boolean;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
}

/** Selected month and its totals, always derived from the saved transactions. */
export function useMonthlyStatistics(): MonthlyStatisticsResult {
  const { transactions } = useTransactions();
  const currentMonth = toMonthKey(todayKey());
  const [month, setMonth] = useState(currentMonth);

  const statistics = useMemo(() => {
    const monthTransactions = filterByMonth(transactions, month);
    return {
      ...calculateSummary(monthTransactions),
      categoryTotals: calculateCategoryTotals(monthTransactions),
      isEmpty: monthTransactions.length === 0,
    };
  }, [transactions, month]);

  return {
    ...statistics,
    month,
    canGoNext: month < currentMonth,
    goToPreviousMonth: () => setMonth(shiftMonthKey(month, -1)),
    goToNextMonth: () => setMonth(shiftMonthKey(month, 1)),
  };
}
