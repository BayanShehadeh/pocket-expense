import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '../../hooks/useTheme';
import { radius, spacing, textStyles, type ColorPalette } from '../../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  accessibilityHint?: string;
}

const MIN_TOUCH_HEIGHT = 48;

function getVariantColors(colors: ColorPalette, variant: ButtonVariant) {
  switch (variant) {
    case 'secondary':
      return { background: colors.primarySoft, pressed: colors.border, text: colors.primary };
    case 'danger':
      return { background: colors.danger, pressed: colors.dangerPressed, text: colors.onDanger };
    default:
      return { background: colors.primary, pressed: colors.primaryPressed, text: colors.onPrimary };
  }
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  accessibilityHint,
}: ButtonProps) {
  const { colors } = useTheme();
  const palette = getVariantColors(colors, variant);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: pressed ? palette.pressed : palette.background },
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: MIN_TOUCH_HEIGHT,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...textStyles.bodyStrong,
  },
  disabled: {
    opacity: 0.5,
  },
});
