import { StyleSheet } from 'react-native';

import { radius, spacing, textStyles, type ColorPalette } from '../../theme';

/** Props shared by DateField (iOS/Android) and DateField.web. */
export interface DateFieldProps {
  label: string;
  /** Selected date as 'YYYY-MM-DD'. */
  value: string;
  onChange: (dateKey: string) => void;
  /** Latest selectable date as 'YYYY-MM-DD' (e.g. today). */
  maximumDate?: string;
  error?: string;
}

export const DATE_FIELD_MIN_HEIGHT = 48;

export const createDateFieldStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      gap: spacing.xs,
    },
    label: {
      ...textStyles.label,
      color: colors.textSecondary,
    },
    field: {
      minHeight: DATE_FIELD_MIN_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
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
      color: colors.textPrimary,
    },
    error: {
      ...textStyles.caption,
      color: colors.danger,
    },
  });
