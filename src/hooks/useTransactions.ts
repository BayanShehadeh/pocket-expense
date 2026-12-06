import { useContext } from 'react';

import { TransactionsContext, type TransactionsContextValue } from '../context/TransactionsContext';
import type { Transaction } from '../types/transaction';

export function useTransactions(): TransactionsContextValue {
  const context = useContext(TransactionsContext);
  if (context === null) {
    throw new Error('useTransactions must be used inside TransactionsProvider.');
  }
  return context;
}

/** Latest version of one transaction, or undefined if it does not exist (e.g. deleted). */
export function useTransaction(id: string | undefined): Transaction | undefined {
  const { getById } = useTransactions();
  return id === undefined ? undefined : getById(id);
}
