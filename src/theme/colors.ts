// Color palettes for the light and dark themes. Both have exactly the same keys,
// so every component works with either one (see ThemeContext).

export type ColorScheme = 'light' | 'dark';

export const lightColors = {
  primary: '#0F7C7C',
  primaryPressed: '#0B6262',
  primarySoft: '#E6F2F1',
  onPrimary: '#FFFFFF',
  /** Secondary text on a primary background (e.g. "Current balance" label). */
  onPrimaryMuted: 'rgba(255, 255, 255, 0.85)',

  background: '#F3F6F9',
  surface: '#FFFFFF',
  border: '#DCE3EA',
  overlay: 'rgba(15, 23, 42, 0.35)',

  textPrimary: '#1B2A41',
  textSecondary: '#5B6B7F',
  textMuted: '#8A97A8',
  placeholder: '#9AA6B5',

  income: '#1E7A4A',
  expense: '#B83A48',

  danger: '#B83A48',
  dangerPressed: '#992F3B',
  dangerSoft: '#FBECEE',
  onDanger: '#FFFFFF',
};

export type ColorPalette = typeof lightColors;

export const darkColors: ColorPalette = {
  primary: '#2A9D9D',
  primaryPressed: '#238585',
  primarySoft: '#173634',
  onPrimary: '#FFFFFF',
  onPrimaryMuted: 'rgba(255, 255, 255, 0.85)',

  background: '#0F1720',
  surface: '#1A2430',
  border: '#2B3847',
  overlay: 'rgba(0, 0, 0, 0.6)',

  textPrimary: '#E6EDF3',
  textSecondary: '#A3B1C2',
  textMuted: '#7D8B9C',
  placeholder: '#6B7889',

  income: '#4CC38A',
  expense: '#F06C7B',

  danger: '#D9534F',
  dangerPressed: '#B94440',
  dangerSoft: '#3A1F25',
  onDanger: '#FFFFFF',
};

export const palettes: Record<ColorScheme, ColorPalette> = {
  light: lightColors,
  dark: darkColors,
};

/** @deprecated Temporary alias while components move to useTheme(). Removed in a later step. */
export const colors = lightColors;

export type ColorName = keyof ColorPalette;
