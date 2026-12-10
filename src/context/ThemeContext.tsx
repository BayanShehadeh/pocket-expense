import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { loadThemePreference, saveThemePreference } from '../services/storage/themeStorage';
import { palettes, type ColorPalette, type ColorScheme } from '../theme';

export interface ThemeContextValue {
  scheme: ColorScheme;
  isDark: boolean;
  colors: ColorPalette;
  /** Switches between light and dark and remembers the choice. */
  toggleScheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Light / dark theme. Until the user presses the toggle, the app follows the phone's
 * appearance setting. After that, the user's choice is saved and always used.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreference] = useState<ColorScheme | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isActive = true;
    loadThemePreference()
      .catch((error: unknown) => {
        console.error('Failed to load theme preference', error);
        return null;
      })
      .then((saved) => {
        if (isActive) {
          setPreference(saved);
          setIsLoaded(true);
        }
      });
    return () => {
      isActive = false;
    };
  }, []);

  const scheme: ColorScheme = preference ?? (systemScheme === 'dark' ? 'dark' : 'light');

  const toggleScheme = useCallback(() => {
    const next: ColorScheme = scheme === 'dark' ? 'light' : 'dark';
    setPreference(next);
    saveThemePreference(next).catch((error: unknown) => {
      console.error('Failed to save theme preference', error);
    });
  }, [scheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ scheme, isDark: scheme === 'dark', colors: palettes[scheme], toggleScheme }),
    [scheme, toggleScheme],
  );

  // Wait for the saved choice (a few ms) so the app never flashes the wrong theme.
  if (!isLoaded) {
    return null;
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
