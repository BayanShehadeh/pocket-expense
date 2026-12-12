import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { DEFAULT_CURRENCY, findCurrency, type Currency } from '../constants/currencies';
import { loadCurrencyCode, saveCurrencyCode } from '../services/storage/currencyStorage';

export interface CurrencyContextValue {
  currency: Currency;
  /** Changes the currency shown in the whole app and remembers the choice. */
  setCurrency: (currency: Currency) => void;
}

export const CurrencyContext = createContext<CurrencyContextValue | null>(null);

/**
 * One currency for the whole app. It only changes the symbol shown next to amounts:
 * saved amounts are never converted, because the app is offline and has no exchange rates.
 */
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(DEFAULT_CURRENCY);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isActive = true;
    loadCurrencyCode()
      .catch((error: unknown) => {
        console.error('Failed to load currency', error);
        return null;
      })
      .then((code) => {
        if (isActive) {
          // An unknown code (e.g. a currency removed later) falls back to the default.
          setCurrencyState(findCurrency(code) ?? DEFAULT_CURRENCY);
          setIsLoaded(true);
        }
      });
    return () => {
      isActive = false;
    };
  }, []);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
    saveCurrencyCode(next.code).catch((error: unknown) => {
      console.error('Failed to save currency', error);
    });
  }, []);

  const value = useMemo<CurrencyContextValue>(
    () => ({ currency, setCurrency }),
    [currency, setCurrency],
  );

  // Wait for the saved choice (a few ms) so amounts never flash with the wrong symbol.
  if (!isLoaded) {
    return null;
  }

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
