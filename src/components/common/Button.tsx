import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing, textStyles } from '../../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  accessibilityHint?: string;
}

const MIN_TOUCH_HEIGHT = 48;

const variantStyles = {
  primary: { background: colors.primary, pressed: colors.primaryPressed, text: colors.onPrimary },
  secondary: { background: colors.primarySoft, pressed: colors.border, text: colors.primary },
  danger: { background: colors.danger, pressed: colors.dangerPressed, text: colors.onDanger },
} as const;

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  accessibilityHint,
}: ButtonProps) {
  const palette = variantStyles[variant];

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
