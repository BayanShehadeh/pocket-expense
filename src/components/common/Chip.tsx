import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing, textStyles } from '../../theme';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

const MIN_CHIP_HEIGHT = 40;

/** Small selectable pill (e.g. a category option). */
export function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected, checked: selected }}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : pressed && styles.chipPressed,
      ]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: MIN_CHIP_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  chipPressed: {
    backgroundColor: colors.primarySoft,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  label: {
    ...textStyles.label,
    color: colors.textSecondary,
  },
  labelSelected: {
    color: colors.onPrimary,
  },
});
