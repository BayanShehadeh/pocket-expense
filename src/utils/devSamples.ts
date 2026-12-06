// TODO(step-7): remove this file once the real transaction form is built.
// Temporary helper so navigation, details and persistence can be tested before the form exists.
import type { TransactionInput } from '../types/transaction';
import { todayKey } from './date';

const SAMPLES: readonly Omit<TransactionInput, 'date'>[] = [
  { title: 'Salary', amountCents: 200000, type: 'income', category: 'salary' },
  { title: 'Groceries', amountCents: 8000, type: 'expense', category: 'food', description: 'Weekly shopping' },
  { title: 'Transport', amountCents: 2500, type: 'expense', category: 'transport' },
  { title: 'Internet', amountCents: 7500, type: 'expense', category: 'bills' },
];

/** Returns the next sample in the list, cycling by the number of existing transactions. */
export function createSampleTransactionInput(existingCount: number): TransactionInput {
  const sample = SAMPLES[existingCount % SAMPLES.length];
  return { ...sample, date: todayKey() };
}
