import type { TransactionFormValues } from '../../types/transaction';
import { TITLE_MAX_LENGTH, validateTransactionForm } from '../validation';

const TODAY = '2026-12-10';

const validValues: TransactionFormValues = {
  title: 'Groceries',
  amount: '80.00',
  type: 'expense',
  category: 'food',
  date: '2026-12-03',
  description: 'Weekly shopping',
};

function validate(changes: Partial<TransactionFormValues> = {}) {
  return validateTransactionForm({ ...validValues, ...changes }, TODAY);
}

describe('validateTransactionForm', () => {
  it('returns clean data for valid input', () => {
    expect(validate({ title: '  Groceries  ', description: '  Weekly shopping ' })).toEqual({
      isValid: true,
      data: {
        title: 'Groceries',
        amountCents: 8000,
        type: 'expense',
        category: 'food',
        date: '2026-12-03',
        description: 'Weekly shopping',
      },
    });
  });

  it('accepts an empty description and leaves it out of the data', () => {
    const result = validate({ description: '   ' });
    expect(result.isValid).toBe(true);
    expect(result).not.toHaveProperty('data.description');
  });

  it('accepts custom categories and the date of today', () => {
    expect(validate({ category: 'custom:Pets', date: TODAY }).isValid).toBe(true);
  });

  it('accepts a title of the maximum length', () => {
    expect(validate({ title: 'a'.repeat(TITLE_MAX_LENGTH) }).isValid).toBe(true);
  });

  // Acceptance scenario 9: invalid input must not save.
  it.each<[string, Partial<TransactionFormValues>, object]>([
    ['empty title', { title: '' }, { title: 'Title is required.' }],
    ['blank title', { title: '   ' }, { title: 'Title is required.' }],
    [
      'too long title',
      { title: 'a'.repeat(TITLE_MAX_LENGTH + 1) },
      { title: 'Title must be 60 characters or fewer.' },
    ],
    ['empty amount', { amount: '' }, { amount: 'Amount is required.' }],
    ['zero amount', { amount: '0' }, { amount: 'Enter an amount greater than zero.' }],
    ['negative amount', { amount: '-10' }, { amount: 'Enter an amount greater than zero.' }],
    ['non-numeric amount', { amount: 'abc' }, { amount: 'Enter a valid number.' }],
    ['missing category', { category: '' }, { category: 'Choose a category.' }],
    ['category of the other type', { category: 'salary' }, { category: 'Choose a category.' }],
    ['missing date', { date: '' }, { date: 'Date is required.' }],
    ['future date', { date: '2026-12-11' }, { date: 'Date cannot be in the future.' }],
  ])('rejects %s', (_name, changes, errors) => {
    expect(validate(changes)).toEqual({ isValid: false, errors });
  });

  it('reports every invalid field at once', () => {
    expect(validate({ title: '', amount: '-10', category: '' })).toEqual({
      isValid: false,
      errors: {
        title: 'Title is required.',
        amount: 'Enter an amount greater than zero.',
        category: 'Choose a category.',
      },
    });
  });
});
