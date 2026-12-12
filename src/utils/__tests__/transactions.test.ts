import type { Transaction } from '../../types/transaction';
import {
  calculateCategoryTotals,
  calculateSummary,
  filterByMonth,
  filterTransactions,
  formatShare,
  getRecentTransactions,
  hasActiveFilters,
  sortNewestFirst,
} from '../transactions';

function createTransaction(changes: Partial<Transaction> & { id: string }): Transaction {
  return {
    title: changes.id,
    amountCents: 1000,
    type: 'expense',
    category: 'food',
    date: '2026-12-01',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    ...changes,
  };
}

const salary = createTransaction({
  id: 'salary',
  title: 'Salary',
  amountCents: 200000,
  type: 'income',
  category: 'salary',
});
const groceries = createTransaction({
  id: 'groceries',
  title: 'Groceries',
  amountCents: 8000,
  date: '2026-12-03',
});
const transport = createTransaction({
  id: 'transport',
  title: 'Transport',
  amountCents: 2500,
  category: 'transport',
  date: '2026-12-02',
});
const internet = createTransaction({
  id: 'internet',
  title: 'Internet',
  amountCents: 7500,
  category: 'bills',
  createdAt: '2026-12-01T11:00:00.000Z',
});

const all = [salary, groceries, transport, internet];

const ids = (transactions: Transaction[]) => transactions.map(({ id }) => id);

describe('calculateSummary (acceptance scenarios 1-6)', () => {
  it('1. starts at zero with no transactions', () => {
    expect(calculateSummary([])).toEqual({ incomeCents: 0, expenseCents: 0, balanceCents: 0 });
  });

  it('2. counts the salary as income', () => {
    expect(calculateSummary([salary])).toEqual({
      incomeCents: 200000,
      expenseCents: 0,
      balanceCents: 200000,
    });
  });

  it('3-4. subtracts the three expenses', () => {
    expect(calculateSummary(all)).toEqual({
      incomeCents: 200000,
      expenseCents: 18000,
      balanceCents: 182000,
    });
  });

  it('5-6. is correct after Groceries becomes $90 and Transport is deleted', () => {
    const editedGroceries = { ...groceries, amountCents: 9000 };
    expect(calculateSummary([salary, editedGroceries, transport, internet]).balanceCents).toBe(
      181000,
    );
    expect(calculateSummary([salary, editedGroceries, internet])).toEqual({
      incomeCents: 200000,
      expenseCents: 16500,
      balanceCents: 183500,
    });
  });

  it('gives a negative balance when expenses are higher than income', () => {
    expect(calculateSummary([groceries]).balanceCents).toBe(-8000);
  });
});

describe('calculateCategoryTotals', () => {
  it('adds up expenses of the same category, highest first, and ignores income', () => {
    const restaurant = createTransaction({ id: 'restaurant', amountCents: 2000 });
    expect(calculateCategoryTotals([salary, transport, internet, groceries, restaurant])).toEqual([
      { category: 'food', amountCents: 10000, share: 0.5 },
      { category: 'bills', amountCents: 7500, share: 0.375 },
      { category: 'transport', amountCents: 2500, share: 0.125 },
    ]);
  });

  it('keeps custom categories separate', () => {
    const rent = createTransaction({ id: 'rent', amountCents: 8000, category: 'custom:Rent' });
    expect(calculateCategoryTotals([groceries, rent]).map(({ category }) => category)).toEqual([
      'food',
      'custom:Rent',
    ]);
  });

  it('returns nothing when there are no expenses', () => {
    expect(calculateCategoryTotals([])).toEqual([]);
    expect(calculateCategoryTotals([salary])).toEqual([]);
  });
});

describe('formatShare', () => {
  it.each([
    [1, '100%'],
    [9000 / 16500, '55%'],
    [0.01, '1%'],
    [0.004, '<1%'],
  ])('formats %d as %s', (share, expected) => {
    expect(formatShare(share)).toBe(expected);
  });
});

describe('filterByMonth', () => {
  const november = createTransaction({ id: 'rent', amountCents: 50000, date: '2026-11-30' });
  const lastYear = createTransaction({ id: 'old', date: '2025-12-03' });

  it('keeps only the selected month, also when another year has the same month', () => {
    const transactions = [...all, november, lastYear];
    expect(filterByMonth(transactions, '2026-12')).toEqual(all);
    expect(ids(filterByMonth(transactions, '2026-11'))).toEqual(['rent']);
  });

  it('gives the totals of one month together with calculateSummary', () => {
    expect(calculateSummary(filterByMonth([...all, november], '2026-11'))).toEqual({
      incomeCents: 0,
      expenseCents: 50000,
      balanceCents: -50000,
    });
  });

  it('returns nothing for a month without transactions', () => {
    expect(filterByMonth(all, '2026-10')).toEqual([]);
  });
});

describe('sorting', () => {
  it('puts the newest date first, then the most recently created', () => {
    expect(ids(sortNewestFirst(all))).toEqual(['groceries', 'transport', 'internet', 'salary']);
  });

  it('does not change the original list', () => {
    const original = [...all];
    sortNewestFirst(all);
    expect(all).toEqual(original);
  });

  it('returns only the five most recent transactions', () => {
    const seven = [1, 2, 3, 4, 5, 6, 7].map((day) =>
      createTransaction({ id: `day-${day}`, date: `2026-12-0${day}` }),
    );
    expect(ids(getRecentTransactions(seven))).toEqual(['day-7', 'day-6', 'day-5', 'day-4', 'day-3']);
  });
});

describe('filterTransactions', () => {
  it('returns everything, newest first, without filters', () => {
    expect(ids(filterTransactions(all, { query: '', type: 'all' }))).toEqual([
      'groceries',
      'transport',
      'internet',
      'salary',
    ]);
  });

  it('filters by type', () => {
    expect(ids(filterTransactions(all, { query: '', type: 'income' }))).toEqual(['salary']);
  });

  it('7. finds only Groceries when searching with Expense selected', () => {
    expect(ids(filterTransactions(all, { query: 'Groceries', type: 'expense' }))).toEqual([
      'groceries',
    ]);
  });

  it('ignores letter case and extra spaces, and matches part of the title', () => {
    expect(ids(filterTransactions(all, { query: '  GROC ', type: 'all' }))).toEqual(['groceries']);
  });

  it('returns nothing when the title matches but the type does not', () => {
    expect(filterTransactions(all, { query: 'Groceries', type: 'income' })).toEqual([]);
  });
});

describe('hasActiveFilters', () => {
  it('is false only for an empty search with type All', () => {
    expect(hasActiveFilters({ query: '  ', type: 'all' })).toBe(false);
    expect(hasActiveFilters({ query: 'a', type: 'all' })).toBe(true);
    expect(hasActiveFilters({ query: '', type: 'income' })).toBe(true);
  });
});
