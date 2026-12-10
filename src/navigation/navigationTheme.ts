import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import type { ColorPalette } from '../theme';

/** Maps the app palette onto React Navigation so headers and tab bar match the design. */
export function createNavigationTheme(colors: ColorPalette, isDark: boolean): Theme {
  const base = isDark ? DarkTheme : DefaultTheme;
  return {
    ...base,
    dark: isDark,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.danger,
    },
  };
}
