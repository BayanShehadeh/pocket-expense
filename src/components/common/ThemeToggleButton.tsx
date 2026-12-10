import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, type ColorPalette } from '../../theme';

const BUTTON_SIZE = 44;

/** Round button that switches between light and dark mode: a moon in light mode, a sun in dark mode. */
export function ThemeToggleButton() {
  const styles = useThemedStyles(createStyles);
  const { colors, isDark, toggleScheme } = useTheme();

  return (
    <Pressable
      onPress={toggleScheme}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons
        name={isDark ? 'sunny-outline' : 'moon-outline'}
        size={fontSize.xl}
        color={colors.primary}
      />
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
