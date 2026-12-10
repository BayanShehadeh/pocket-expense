import type { Ref } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { radius, spacing, textStyles, type ColorPalette } from '../../theme';

interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  /** Validation message shown under the input. Also turns the border red. */
  error?: string;
  /** Lets a parent move focus to this input (e.g. "next" on the keyboard). */
  ref?: Ref<TextInputInstance>;
}

const MIN_INPUT_HEIGHT = 48;
const MULTILINE_MIN_HEIGHT = 96;

/** Labeled text input with an inline error message. */
export function TextField({ label, error, ref, multiline, ...inputProps }: TextFieldProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const hasError = Boolean(error);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        ref={ref}
        multiline={multiline}
        placeholderTextColor={colors.placeholder}
        accessibilityLabel={label}
        accessibilityHint={error}
        style={[styles.input, multiline && styles.multiline, hasError && styles.inputError]}
        {...inputProps}
      />
      {hasError ? (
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
    input: {
      ...textStyles.body,
      minHeight: MIN_INPUT_HEIGHT,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      color: colors.textPrimary,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: radius.md,
    },
    multiline: {
      minHeight: MULTILINE_MIN_HEIGHT,
      paddingTop: spacing.md,
      textAlignVertical: 'top',
    },
    inputError: {
      borderColor: colors.danger,
    },
    error: {
      ...textStyles.caption,
      color: colors.danger,
    },
  });
