import type { TransactionType } from '../types/transaction';

export interface Category {
  id: string;
  label: string;
}

// Ids are unique across both lists so a label can always be resolved from an id.
export const INCOME_CATEGORIES: readonly Category[] = [
  { id: 'salary', label: 'Salary' },
  { id: 'freelance', label: 'Freelance' },
  { id: 'gift', label: 'Gift' },
  { id: 'investment', label: 'Investment' },
  { id: 'income-other', label: 'Other' },
];

export const EXPENSE_CATEGORIES: readonly Category[] = [
  { id: 'food', label: 'Food' },
  { id: 'transport', label: 'Transport' },
  { id: 'bills', label: 'Bills' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'health', label: 'Health' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'expense-other', label: 'Other' },
];

export function getCategoriesByType(type: TransactionType): readonly Category[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

export function isCategoryValidForType(categoryId: string, type: TransactionType): boolean {
  return getCategoriesByType(type).some((category) => category.id === categoryId);
}

/** Returns the display label, or the raw id if the category is unknown. */
export function getCategoryLabel(categoryId: string): string {
  const category = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES].find(
    (item) => item.id === categoryId,
  );
  return category?.label ?? categoryId;
}
