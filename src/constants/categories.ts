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

// Custom categories typed by the user are stored in the transaction itself as
// "custom:<Label>". The prefix keeps them apart from the preset ids above.
const CUSTOM_CATEGORY_PREFIX = 'custom:';

export const CATEGORY_NAME_MAX_LENGTH = 30;

export function getCategoriesByType(type: TransactionType): readonly Category[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

export function isCustomCategoryId(categoryId: string): boolean {
  return categoryId.startsWith(CUSTOM_CATEGORY_PREFIX);
}

/**
 * Returns the category id for a name typed by the user. Reuses a preset or an
 * existing custom category with the same name (case-insensitive) instead of
 * creating a duplicate. Returns null for an empty or too long name.
 */
export function resolveCategoryName(
  name: string,
  type: TransactionType,
  existingCustomIds: readonly string[] = [],
): string | null {
  const label = name.trim().replace(/\s+/g, ' ');
  if (label === '' || label.length > CATEGORY_NAME_MAX_LENGTH) {
    return null;
  }
  const key = label.toLowerCase();
  const preset = getCategoriesByType(type).find((category) => category.label.toLowerCase() === key);
  if (preset) {
    return preset.id;
  }
  const existing = existingCustomIds.find((id) => getCategoryLabel(id).toLowerCase() === key);
  return existing ?? `${CUSTOM_CATEGORY_PREFIX}${label}`;
}

/** Presets must belong to the type. Custom categories are valid for both types. */
export function isCategoryValidForType(categoryId: string, type: TransactionType): boolean {
  if (isCustomCategoryId(categoryId)) {
    const label = getCategoryLabel(categoryId);
    return label.trim() !== '' && label.length <= CATEGORY_NAME_MAX_LENGTH;
  }
  return getCategoriesByType(type).some((category) => category.id === categoryId);
}

/** Returns the display label, or the raw id if the category is unknown. */
export function getCategoryLabel(categoryId: string): string {
  if (isCustomCategoryId(categoryId)) {
    return categoryId.slice(CUSTOM_CATEGORY_PREFIX.length);
  }
  const category = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES].find(
    (item) => item.id === categoryId,
  );
  return category?.label ?? categoryId;
}
