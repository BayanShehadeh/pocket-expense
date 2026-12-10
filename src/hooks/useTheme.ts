import { useContext, useMemo } from 'react';

import { ThemeContext, type ThemeContextValue } from '../context/ThemeContext';
import type { ColorPalette } from '../theme';

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used inside ThemeProvider.');
  }
  return context;
}

/**
 * Builds a component's styles from the current palette and rebuilds them only when the
 * theme changes. Define `createStyles` outside the component so it stays the same function.
 */
export function useThemedStyles<T>(createStyles: (colors: ColorPalette) => T): T {
  const { colors } = useTheme();
  return useMemo(() => createStyles(colors), [createStyles, colors]);
}
