import { useContext } from 'react';

import { CurrencyContext, type CurrencyContextValue } from '../context/CurrencyContext';

export function useCurrency(): CurrencyContextValue {
  const context = useContext(CurrencyContext);
  if (context === null) {
    throw new Error('useCurrency must be used inside CurrencyProvider.');
  }
  return context;
}
