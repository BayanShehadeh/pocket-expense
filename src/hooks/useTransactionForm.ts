import { useCallback, useState } from 'react';

import { isCategoryValidForType } from '../constants/categories';
import type {
  Transaction,
  TransactionFormErrors,
  TransactionFormValues,
  TransactionInput,
} from '../types/transaction';
import { todayKey } from '../utils/date';
import { centsToInputString } from '../utils/money';
import { FORM_ERROR_MESSAGE, validateTransactionForm } from '../utils/validation';

function getInitialValues(transaction?: Transaction): TransactionFormValues {
  if (!transaction) {
    return {
      title: '',
      amount: '',
      type: 'expense',
      category: '',
      date: todayKey(),
      description: '',
    };
  }
  return {
    title: transaction.title,
    amount: centsToInputString(transaction.amountCents),
    type: transaction.type,
    category: transaction.category,
    date: transaction.date,
    description: transaction.description ?? '',
  };
}

export interface TransactionFormResult {
  values: TransactionFormValues;
  errors: TransactionFormErrors;
  /** Message shown under the save button after a failed submit, otherwise null. */
  formError: string | null;
  setField: <K extends keyof TransactionFormValues>(
    field: K,
    value: TransactionFormValues[K],
  ) => void;
  /** Validates the form. Returns clean data to save, or null and shows the errors. */
  submit: () => TransactionInput | null;
}

/**
 * Form state shared by add and edit mode.
 * Pass an existing transaction to pre-fill the form (edit mode).
 * Input is never cleared when validation fails.
 */
export function useTransactionForm(transaction?: Transaction): TransactionFormResult {
  const [values, setValues] = useState<TransactionFormValues>(() => getInitialValues(transaction));
  const [errors, setErrors] = useState<TransactionFormErrors>({});
  const [hasFailedSubmit, setHasFailedSubmit] = useState(false);

  const setField = useCallback(
    <K extends keyof TransactionFormValues>(field: K, value: TransactionFormValues[K]) => {
      setValues((previous) => {
        const next = { ...previous, [field]: value };
        // Switching type clears a category that does not belong to the new type.
        if (field === 'type' && !isCategoryValidForType(next.category, next.type)) {
          next.category = '';
        }
        return next;
      });
      // Editing a field hides its error until the next submit.
      setErrors((previous) => {
        if (!(field in previous)) {
          return previous;
        }
        const next = { ...previous };
        delete next[field as keyof TransactionFormErrors];
        return next;
      });
    },
    [],
  );

  const submit = useCallback((): TransactionInput | null => {
    const result = validateTransactionForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      setHasFailedSubmit(true);
      return null;
    }
    setErrors({});
    setHasFailedSubmit(false);
    return result.data;
  }, [values]);

  const hasErrors = Object.keys(errors).length > 0;

  return {
    values,
    errors,
    formError: hasFailedSubmit && hasErrors ? FORM_ERROR_MESSAGE : null,
    setField,
    submit,
  };
}
