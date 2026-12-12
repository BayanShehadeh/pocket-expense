import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, spacing, textStyles, type ColorPalette } from '../../theme';

interface OptionRowProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

const ROW_MIN_HEIGHT = 48;

/** One choice in a bottom sheet list, with a check mark when it is selected. */
export function OptionRow({ label, isSelected, onPress }: OptionRowProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={[styles.label, isSelected && styles.labelSelected]} numberOfLines={1}>
        {label}
      </Text>
      {isSelected ? (
        <Ionicons name="checkmark" size={fontSize.lg} color={colors.primary} />
      ) : null}
    </Pressable>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    row: {
      minHeight: ROW_MIN_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.sm,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    pressed: {
      backgroundColor: colors.background,
    },
    label: {
      ...textStyles.body,
      flex: 1,
      color: colors.textPrimary,
    },
    labelSelected: {
      ...textStyles.bodyStrong,
      color: colors.primary,
    },
  });
