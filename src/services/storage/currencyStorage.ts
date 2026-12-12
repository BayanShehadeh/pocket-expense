import AsyncStorage from '@react-native-async-storage/async-storage';

export const CURRENCY_STORAGE_KEY = 'pocket-expense/currency/v1';

/** The saved currency code, or null if the user never picked one. */
export async function loadCurrencyCode(): Promise<string | null> {
  return AsyncStorage.getItem(CURRENCY_STORAGE_KEY);
}

export async function saveCurrencyCode(code: string): Promise<void> {
  await AsyncStorage.setItem(CURRENCY_STORAGE_KEY, code);
}
