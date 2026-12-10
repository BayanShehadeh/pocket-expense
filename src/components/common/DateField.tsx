import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize } from '../../theme';
import { formatLongDate, isValidDateKey, parseDateKey, todayKey, toDateKey } from '../../utils/date';
import { createDateFieldStyles, type DateFieldProps } from './dateField.shared';

/**
 * Date input for iOS and Android (the web version lives in DateField.web.tsx).
 * Android opens the native date dialog; iOS shows an inline calendar under the field.
 */
export function DateField({ label, value, onChange, maximumDate, error }: DateFieldProps) {
  const styles = useThemedStyles(createDateFieldStyles);
  const { colors, isDark } = useTheme();
  const [isIosPickerOpen, setIsIosPickerOpen] = useState(false);

  const selectedDate = parseDateKey(isValidDateKey(value) ? value : todayKey());
  const maxDate = maximumDate ? parseDateKey(maximumDate) : undefined;

  const handleSelect = (date: Date) => {
    onChange(toDateKey(date));
    setIsIosPickerOpen(false);
  };

  const openPicker = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: selectedDate,
        mode: 'date',
        maximumDate: maxDate,
        onValueChange: (_event, date) => handleSelect(date),
      });
    } else {
      setIsIosPickerOpen((isOpen) => !isOpen);
    }
  };

  const displayValue = isValidDateKey(value) ? formatLongDate(value) : 'Select date';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        onPress={openPicker}
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${displayValue}`}
        accessibilityHint={error ?? 'Opens the date picker'}
        style={[styles.field, error ? styles.fieldError : null]}
      >
        <Text style={styles.value}>{displayValue}</Text>
        <Ionicons name="calendar-outline" size={fontSize.lg} color={colors.textMuted} />
      </Pressable>

      {Platform.OS === 'ios' && isIosPickerOpen ? (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="inline"
          maximumDate={maxDate}
          accentColor={colors.primary}
          themeVariant={isDark ? 'dark' : 'light'}
          onValueChange={(_event, date) => handleSelect(date)}
        />
      ) : null}

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
