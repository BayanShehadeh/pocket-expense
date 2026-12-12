export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  /** Positive integer amount in cents. */
  amountCents: number;
  type: TransactionType;
  /** Preset category id from constants/categories.ts, or "custom:<Label>". */
  category: string;
  /** Local date in 'YYYY-MM-DD' format. Never in the future. */
  date: string;
  description?: string;
  /** ISO timestamp. Used as a tie-breaker when sorting. */
  createdAt: string;
  /** ISO timestamp. */
  updatedAt: string;
}

/** Fields the user can create or edit. Id and timestamps are set by the app. */
export type TransactionInput = Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>;

/** Raw form values as typed by the user, before validation. */
export interface TransactionFormValues {
  title: string;
  /** Raw text from the amount input, e.g. "80.00". */
  amount: string;
  type: TransactionType;
  /** Empty string means no category selected. */
  category: string;
  /** 'YYYY-MM-DD' */
  date: string;
  description: string;
}

export type TransactionFormField = 'title' | 'amount' | 'category' | 'date';

export type TransactionFormErrors = Partial<Record<TransactionFormField, string>>;

export type TransactionTypeFilter = 'all' | TransactionType;

export interface TransactionFilters {
  query: string;
  type: TransactionTypeFilter;
}

/** Expenses of one category, derived from transactions. Never stored. */
export interface CategoryTotal {
  /** Category id, see constants/categories.ts. */
  category: string;
  amountCents: number;
  /** Part of all expenses, from 0 to 1. */
  share: number;
}

/** Totals in cents, derived from transactions. Never stored. */
export interface TransactionSummary {
  incomeCents: number;
  expenseCents: number;
  balanceCents: number;
}
