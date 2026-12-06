// Web version of DateField. @react-native-community/datetimepicker has no web
// implementation, so the browser's native <input type="date"> is used instead.
// Metro picks this file automatically for the web platform.
import type { CSSProperties } from 'react';
import { Text, View } from 'react-native';

import { colors, fontSize, radius, spacing } from '../../theme';
import { DATE_FIELD_MIN_HEIGHT, dateFieldStyles as styles, type DateFieldProps } from './dateField.shared';

export function DateField({ label, value, onChange, maximumDate, error }: DateFieldProps) {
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
