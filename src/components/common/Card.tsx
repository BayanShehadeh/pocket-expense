import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useThemedStyles } from '../../hooks/useTheme';
import { radius, shadows, spacing, type ColorPalette } from '../../theme';

interface CardProps {
  children: ReactNode;
  /** Layout overrides only (e.g. flex, margins). Visual style comes from the theme. */
  style?: StyleProp<ViewStyle>;
}

/** White (or dark) surface with border, rounded corners and a soft shadow. */
export function Card({ children, style }: CardProps) {
  const styles = useThemedStyles(createStyles);
  return <View style={[styles.card, style]}>{children}</View>;
}

/** The card look without padding, for components that lay out their own content. */
export function cardSurfaceStyle(colors: ColorPalette): ViewStyle {
  return {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    ...shadows.card,
  };
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    card: {
      ...cardSurfaceStyle(colors),
      padding: spacing.lg,
    },
  });
