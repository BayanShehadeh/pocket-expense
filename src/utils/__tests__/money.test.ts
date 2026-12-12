import {
  centsToInputString,
  formatDifference,
  formatMoney,
  formatSignedAmount,
  MAX_AMOUNT_CENTS,
  parseAmountInput,
} from '../money';

describe('parseAmountInput', () => {
  it.each([
    ['80', 8000],
    ['80.5', 8050],
    ['80.50', 8050],
    ['80,50', 8050],
    ['.5', 50],
    ['0.01', 1],
    ['  25  ', 2500],
    ['007', 700],
    ['999999999.99', MAX_AMOUNT_CENTS],
  ])('converts "%s" to %d cents', (input, cents) => {
    expect(parseAmountInput(input)).toEqual({ ok: true, cents });
  });

  it.each([
    ['', 'empty'],
    ['   ', 'empty'],
    ['abc', 'invalid'],
    ['12abc', 'invalid'],
    ['1.2.3', 'invalid'],
    ['1,234.50', 'invalid'],
    ['.', 'invalid'],
    ['0', 'not-positive'],
    ['0.00', 'not-positive'],
    ['-10', 'not-positive'],
    ['1.234', 'too-many-decimals'],
    ['1000000000', 'too-large'],
  ])('rejects "%s" as %s', (input, error) => {
    expect(parseAmountInput(input)).toEqual({ ok: false, error });
  });
});

describe('centsToInputString', () => {
  it('always shows two decimals', () => {
    expect(centsToInputString(8000)).toBe('80.00');
    expect(centsToInputString(5)).toBe('0.05');
  });

  it('can be parsed back to the same amount', () => {
    expect(parseAmountInput(centsToInputString(123456))).toEqual({ ok: true, cents: 123456 });
  });
});

describe('money formatting', () => {
  it('formats zero, thousands and negative balances', () => {
    expect(formatMoney(0, '$')).toBe('$0.00');
    expect(formatMoney(182000, '$')).toBe('$1,820.00');
    expect(formatMoney(MAX_AMOUNT_CENTS, '$')).toBe('$999,999,999.99');
    expect(formatMoney(-500, '$')).toBe('-$5.00');
  });

  it('adds + for income and - for expenses', () => {
    expect(formatSignedAmount(200000, 'income', '$')).toBe('+$2,000.00');
    expect(formatSignedAmount(8000, 'expense', '$')).toBe('-$80.00');
  });

  it('shows the sign of a difference, and no sign for zero', () => {
    expect(formatDifference(183500, '$')).toBe('+$1,835.00');
    expect(formatDifference(-5000, '$')).toBe('-$50.00');
    expect(formatDifference(0, '$')).toBe('$0.00');
  });

  it('changes only the symbol for another currency, not the amount', () => {
    expect(formatMoney(182000, '€')).toBe('€1,820.00');
    expect(formatSignedAmount(8000, 'expense', '₺')).toBe('-₺80.00');
  });

  it('puts a non-breaking space after a letter symbol', () => {
    expect(formatMoney(-500, 'SAR')).toBe('-SAR\u00A05.00');
    expect(formatSignedAmount(200000, 'income', 'SYP')).toBe('+SYP\u00A02,000.00');
  });
});
