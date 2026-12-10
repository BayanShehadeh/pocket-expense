// Web version of DateField. @react-native-community/datetimepicker has no web
// implementation, so the browser's native <input type="date"> is used instead.
// Metro picks this file automatically for the web platform.
import type { CSSProperties } from 'react';
import { Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, spacing } from '../../theme';
import { createDateFieldStyles, DATE_FIELD_MIN_HEIGHT, type DateFieldProps } from './dateField.shared';

export function DateField({ label, value, onChange, maximumDate, error }: DateFieldProps) {
  const styles = useThemedStyles(createDateFieldStyles);
  const { colors, isDark } = useTheme();
  const inputStyle: CSSProperties = {
    minHeight: DATE_FIELD_MIN_HEIGHT,
    boxSizing: 'border-box',
    width: '100%',
    paddingLeft: spacing.md,
    paddingRight: spacing.md,
    fontSize: fontSize.md,
    fontFamily: 'inherit',
    color: colors.textPrimary,
    backgroundColor: colors.surface,
    border: `1px solid ${error ? colors.danger : colors.border}`,
    borderRadius: radius.md,
    // Makes the browser draw the calendar icon and popup in the matching theme.
    colorScheme: isDark ? 'dark' : 'light',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <input
        type="date"
        value={value}
        max={maximumDate}
        aria-label={label}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        style={inputStyle}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
