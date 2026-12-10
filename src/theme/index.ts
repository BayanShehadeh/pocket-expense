import { colors, darkColors, lightColors, palettes } from './colors';
import { radius } from './radius';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { fontSize, fontWeight, textStyles } from './typography';

export type { ColorPalette, ColorScheme } from './colors';

// Colors depend on the light / dark theme: components read them with useTheme().
export { colors, darkColors, lightColors, palettes };
export { radius, shadows, spacing, fontSize, fontWeight, textStyles };
