import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, spacing, textStyles, type ColorPalette } from '../../theme';
import { formatMonth } from '../../utils/date';

interface MonthSwitcherProps {
  /** 'YYYY-MM' */
  month: string;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

const BUTTON_SIZE = 44;

/** Month name between two arrows, e.g. "‹ December 2026 ›". */
export function MonthSwitcher({ month, canGoNext, onPrevious, onNext }: MonthSwitcherProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPrevious}
        accessibilityRole="button"
        accessibilityLabel="Previous month"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Ionicons name="chevron-back" size={fontSize.xl} color={colors.primary} />
      </Pressable>

      <Text style={styles.month} accessibilityLiveRegion="polite">
        {formatMonth(month)}
      </Text>

      <Pressable
        onPress={onNext}
        disabled={!canGoNext}
        accessibilityRole="button"
        accessibilityLabel="Next month"
        accessibilityState={{ disabled: !canGoNext }}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Ionicons
          name="chevron-forward"
          size={fontSize.xl}
          color={canGoNext ? colors.primary : colors.border}
        />
      </Pressable>
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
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
    month: {
      ...textStyles.sectionTitle,
      flex: 1,
      marginHorizontal: spacing.sm,
      textAlign: 'center',
      color: colors.textPrimary,
    },
  });
