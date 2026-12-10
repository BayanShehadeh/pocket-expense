import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../hooks/useTheme';
import { radius, spacing, textStyles, type ColorPalette } from '../../theme';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Describes the whole group for screen readers, e.g. "Transaction type". */
  accessibilityLabel?: string;
}

const MIN_SEGMENT_HEIGHT = 44;

/** Row of equal-width options where exactly one is selected. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: SegmentedControlProps<T>) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.container} accessibilityRole="tablist" accessibilityLabel={accessibilityLabel}>
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            style={({ pressed }) => [
              styles.segment,
              isSelected ? styles.segmentSelected : pressed && styles.segmentPressed,
            ]}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    segment: {
      flex: 1,
      minHeight: MIN_SEGMENT_HEIGHT,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.sm,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
    },
    segmentPressed: {
      backgroundColor: colors.primarySoft,
    },
    segmentSelected: {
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
