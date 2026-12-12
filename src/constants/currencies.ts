export interface Currency {
  /** ISO 4217 code. */
  code: string;
  symbol: string;
  name: string;
}

// Only currencies with 2 decimals: amounts are stored as integer cents (1/100).
// Currencies such as KWD (3 decimals) or JPY (none) would need a different storage format.
export const CURRENCIES: readonly Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'SYP', symbol: 'SYP', name: 'Syrian Pound' },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'SAR', symbol: 'SAR', name: 'Saudi Riyal' },
];

export const DEFAULT_CURRENCY: Currency = CURRENCIES[0];

export function findCurrency(code: string | null): Currency | undefined {
  return CURRENCIES.find((currency) => currency.code === code);
}
