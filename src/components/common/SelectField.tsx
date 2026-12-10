import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, spacing, textStyles, type ColorPalette } from '../../theme';

interface SelectFieldProps {
  label: string;
  /** Text of the selected option, or undefined when nothing is selected. */
  value?: string;
  placeholder: string;
  onPress: () => void;
  /** Validation message shown under the field. Also turns the border red. */
  error?: string;
}

const MIN_FIELD_HEIGHT = 48;

/** Looks like a text input; tapping it opens a list of options (e.g. a bottom sheet). */
export function SelectField({ label, value, placeholder, onPress, error }: SelectFieldProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const hasValue = value !== undefined && value !== '';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${hasValue ? value : placeholder}`}
        accessibilityHint={error ?? 'Opens the list of options'}
        style={[styles.field, error ? styles.fieldError : null]}
      >
        <Text style={[styles.value, !hasValue && styles.placeholder]} numberOfLines={1}>
          {hasValue ? value : placeholder}
        </Text>
        <Ionicons name="chevron-down" size={fontSize.lg} color={colors.textMuted} />
      </Pressable>
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      gap: spacing.xs,
    },
    label: {
      ...textStyles.label,
      color: colors.textSecondary,
    },
    field: {
      minHeight: MIN_FIELD_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
      paddingHorizontal: spacing.md,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: radius.md,
    },
    fieldError: {
      borderColor: colors.danger,
    },
    value: {
      ...textStyles.body,
      flex: 1,
      color: colors.textPrimary,
    },
    placeholder: {
      color: colors.placeholder,
    },
    error: {
      ...textStyles.caption,
      color: colors.danger,
    },
  });
