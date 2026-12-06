import { DefaultTheme, type Theme } from '@react-navigation/native';

import { colors } from '../theme';

/** Maps the app palette onto React Navigation so headers and tab bar match the design. */
export const navigationTheme: Theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
    notification: colors.danger,
  },
};
