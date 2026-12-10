import { colors } from './colors';

export { darkColors, lightColors, palettes, type ColorPalette, type ColorScheme } from './colors';
import { radius } from './radius';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { fontSize, fontWeight, textStyles } from './typography';

export { colors, radius, shadows, spacing, fontSize, fontWeight, textStyles };

export const theme = {
  colors,
  spacing,
  radius,
  shadows,
  fontSize,
  fontWeight,
  textStyles,
} as const;

export type Theme = typeof theme;
