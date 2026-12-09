import { useMemo } from 'react';

import {
  getCategoriesByType,
  getCategoryLabel,
  isCustomCategoryId,
  type Category,
} from '../constants/categories';
import type { TransactionType } from '../types/transaction';
import { useTransactions } from './useTransactions';

export interface CategoryOptions {
  presets: readonly Category[];
  /** Custom categories already used by saved transactions of this type, sorted by name. */
  custom: Category[];
}

/**
 * Categories the user can pick for a transaction type.
 * Custom categories are derived from saved transactions, so they are never stored separately.
 */
export function useCategoryOptions(type: TransactionType): CategoryOptions {
  const { transactions } = useTransactions();

  return useMemo(() => {
    const customIds = new Set<string>();
    for (const transaction of transactions) {
      if (transaction.type === type && isCustomCategoryId(transaction.category)) {
        customIds.add(transaction.category);
      }
    }
    const custom = [...customIds]
      .map((id) => ({ id, label: getCategoryLabel(id) }))
      .sort((a, b) => a.label.localeCompare(b.label));

    return { presets: getCategoriesByType(type), custom };
  }, [transactions, type]);
}
