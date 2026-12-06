import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, shadows, spacing } from '../../theme';

interface CardProps {
  children: ReactNode;
  /** Layout overrides only (e.g. flex, margins). Visual style comes from the theme. */
  style?: StyleProp<ViewStyle>;
}

/** White surface with border, rounded corners and a soft shadow. */
export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export const cardStyles = StyleSheet.create({
  surface: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    ...shadows.card,
  },
});

const styles = StyleSheet.create({
  card: {
    ...cardStyles.surface,
    padding: spacing.lg,
  },
});
