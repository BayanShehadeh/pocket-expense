import { useCallback, useMemo, useState } from 'react';

import type { Transaction, TransactionTypeFilter } from '../types/transaction';
import { filterTransactions, hasActiveFilters } from '../utils/transactions';
import { useTransactions } from './useTransactions';

export interface TransactionFiltersResult {
  query: string;
  type: TransactionTypeFilter;
  setQuery: (query: string) => void;
  setType: (type: TransactionTypeFilter) => void;
  resetFilters: () => void;
  /** Search and type filter combined, newest first. */
  filteredTransactions: Transaction[];
  hasActiveFilters: boolean;
  /** True when there are no saved transactions at all (first use). */
  isEmpty: boolean;
}

export function useTransactionFilters(): TransactionFiltersResult {
  const { transactions } = useTransactions();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<TransactionTypeFilter>('all');

  const resetFilters = useCallback(() => {
    setQuery('');
    setType('all');
  }, []);

  const filteredTransactions = useMemo(
    () => filterTransactions(transactions, { query, type }),
    [transactions, query, type],
  );

  return {
    query,
    type,
    setQuery,
    setType,
    resetFilters,
    filteredTransactions,
    hasActiveFilters: hasActiveFilters({ query, type }),
    isEmpty: transactions.length === 0,
  };
}
