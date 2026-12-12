import type { Transaction } from '../../types/transaction';
import { buildCsv } from '../csv';

const HEADER = 'Date,Title,Type,Category,Amount,Currency,Description';

const groceries: Transaction = {
  id: 'groceries',
  title: 'Groceries',
  amountCents: 9000,
  type: 'expense',
  category: 'food',
  date: '2026-12-10',
  description: 'Weekly shopping',
  createdAt: '2026-12-10T10:00:00.000Z',
  updatedAt: '2026-12-10T10:00:00.000Z',
};

/** Lines of the file without the UTF-8 mark at the start. */
function getLines(transactions: Transaction[]): string[] {
  return buildCsv(transactions, 'USD').replace('\uFEFF', '').split('\r\n');
}

describe('buildCsv', () => {
  it('starts with the UTF-8 mark for Excel', () => {
    expect(buildCsv([], 'USD')).toBe(`\uFEFF${HEADER}`);
  });

  it('writes one line per transaction, newest first', () => {
    const salary: Transaction = {
      ...groceries,
      id: 'salary',
      title: 'Salary',
      amountCents: 200000,
      type: 'income',
      category: 'salary',
      date: '2026-12-01',
      description: undefined,
    };
    expect(getLines([salary, groceries])).toEqual([
      HEADER,
      '2026-12-10,Groceries,Expense,Food,90.00,USD,Weekly shopping',
      '2026-12-01,Salary,Income,Salary,2000.00,USD,',
    ]);
  });

  it('keeps commas, quotes and line breaks inside one cell', () => {
    const title = 'Milk, "fresh"';
    const description = 'line 1\nline 2';
    expect(getLines([{ ...groceries, title, description }])[1]).toBe(
      '2026-12-10,"Milk, ""fresh""",Expense,Food,90.00,USD,"line 1\nline 2"',
    );
  });

  it.each(['=1+1', '+1', '-1', '@SUM(A1)'])('does not let Excel run "%s" as a formula', (title) => {
    expect(getLines([{ ...groceries, title }])[1]).toContain(`,'${title},`);
  });

  it('uses the name of custom categories and keeps Arabic text', () => {
    const line = getLines([{ ...groceries, title: 'خبز', category: 'custom:Rent' }])[1];
    expect(line).toBe('2026-12-10,خبز,Expense,Rent,90.00,USD,Weekly shopping');
  });
});
