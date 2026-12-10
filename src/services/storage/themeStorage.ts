import AsyncStorage from '@react-native-async-storage/async-storage';

import type { ColorScheme } from '../../theme';

export const THEME_STORAGE_KEY = 'pocket-expense/theme/v1';

/** The scheme the user picked with the toggle, or null if they never picked one. */
export async function loadThemePreference(): Promise<ColorScheme | null> {
  const value = await AsyncStorage.getItem(THEME_STORAGE_KEY);
  return value === 'light' || value === 'dark' ? value : null;
}

export async function saveThemePreference(scheme: ColorScheme): Promise<void> {
  await AsyncStorage.setItem(THEME_STORAGE_KEY, scheme);
}
