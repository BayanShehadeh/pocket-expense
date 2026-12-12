import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, type ColorPalette } from '../../theme';

interface IconButtonProps {
  icon: ComponentProps<typeof Ionicons>['name'];
  /** Read by screen readers, because the button has no visible text. */
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

const BUTTON_SIZE = 44;

/** Round button with an icon only. */
export function IconButton({ icon, label, onPress, disabled = false }: IconButtonProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons name={icon} size={fontSize.xl} color={disabled ? colors.border : colors.primary} />
    </Pressable>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    button: {
      width: BUTTON_SIZE,
      height: BUTTON_SIZE,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
    },
    pressed: {
      backgroundColor: colors.primarySoft,
    },
  });
