import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Transaction } from '../../types/transaction';

// Bump the version suffix if the stored shape ever changes.
export const TRANSACTIONS_STORAGE_KEY = 'pocket-expense/transactions/v1';

function isTransaction(value: unknown): value is Transaction {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.amountCents === 'number' &&
    Number.isInteger(item.amountCents) &&
    item.amountCents > 0 &&
    (item.type === 'income' || item.type === 'expense') &&
    typeof item.category === 'string' &&
    typeof item.date === 'string' &&
    (item.description === undefined || typeof item.description === 'string') &&
    typeof item.createdAt === 'string' &&
    typeof item.updatedAt === 'string'
  );
}

/**
 * Loads all saved transactions. Returns an empty list when nothing is saved yet.
 * Invalid items are skipped. Throws if the stored data cannot be read or parsed.
 */
export async function loadTransactions(): Promise<Transaction[]> {
  const raw = await AsyncStorage.getItem(TRANSACTIONS_STORAGE_KEY);
  if (raw === null) {
    return [];
  }

  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('Stored transactions are not an array.');
  }
  return parsed.filter(isTransaction);
}

/** Replaces all saved transactions with the given list. */
export async function saveTransactions(transactions: readonly Transaction[]): Promise<void> {
  await AsyncStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(transactions));
}
