import { isCategoryValidForType } from '../constants/categories';
import type {
  TransactionFormErrors,
  TransactionFormValues,
  TransactionInput,
} from '../types/transaction';
import { isFutureDateKey, isValidDateKey, todayKey } from './date';
import { parseAmountInput, type AmountParseError } from './money';

export const TITLE_MAX_LENGTH = 60;

export const FORM_ERROR_MESSAGE = 'Please correct the highlighted fields.';

const AMOUNT_ERROR_MESSAGES: Record<AmountParseError, string> = {
  empty: 'Amount is required.',
  invalid: 'Enter a valid number.',
  'not-positive': 'Enter an amount greater than zero.',
  'too-many-decimals': 'Use at most 2 decimal places.',
  'too-large': 'Amount is too large.',
};

export type ValidationResult =
  | { isValid: true; data: TransactionInput }
  | { isValid: false; errors: TransactionFormErrors };

/**
 * Validates raw form values. On success returns clean data ready to save
 * (trimmed strings, amount in cents). On failure returns one message per field.
 */
export function validateTransactionForm(
  values: TransactionFormValues,
  today: string = todayKey(),
): ValidationResult {
  const errors: TransactionFormErrors = {};

  const title = values.title.trim();
  if (title === '') {
    errors.title = 'Title is required.';
  } else if (title.length > TITLE_MAX_LENGTH) {
    errors.title = `Title must be ${TITLE_MAX_LENGTH} characters or fewer.`;
  }

  const amount = parseAmountInput(values.amount);
  if (!amount.ok) {
    errors.amount = AMOUNT_ERROR_MESSAGES[amount.error];
  }

  if (values.category === '' || !isCategoryValidForType(values.category, values.type)) {
    errors.category = 'Choose a category.';
  }

  if (!isValidDateKey(values.date)) {
    errors.date = 'Date is required.';
  } else if (isFutureDateKey(values.date, today)) {
    errors.date = 'Date cannot be in the future.';
  }

  if (!amount.ok || Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  const description = values.description.trim();
  return {
    isValid: true,
    data: {
      title,
      amountCents: amount.cents,
      type: values.type,
      category: values.category,
      date: values.date,
      ...(description !== '' && { description }),
    },
  };
}
