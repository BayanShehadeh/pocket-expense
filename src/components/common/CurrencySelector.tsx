import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CURRENCIES, type Currency } from '../../constants/currencies';
import { useCurrency } from '../../hooks/useCurrency';
import { useThemedStyles } from '../../hooks/useTheme';
import { radius, spacing, textStyles, type ColorPalette } from '../../theme';
import { BottomSheet } from './BottomSheet';
import { OptionRow } from './OptionRow';

const BUTTON_HEIGHT = 44;

/** "$ USD", or just "SAR" when the symbol is the code itself. */
function getShortLabel({ code, symbol }: Currency): string {
  return symbol === code ? code : `${symbol} ${code}`;
}

/** Button with the current currency. Opens a bottom sheet to pick another one. */
export function CurrencySelector() {
  const styles = useThemedStyles(createStyles);
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (next: Currency) => {
    setCurrency(next);
    setIsOpen(false);
  };

  return (
    <>
      <Pressable
        onPress={() => setIsOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`Currency: ${currency.name}`}
        accessibilityHint="Opens the currency list"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.label}>{getShortLabel(currency)}</Text>
      </Pressable>

      <BottomSheet visible={isOpen} title="Select currency" onClose={() => setIsOpen(false)}>
        <Text style={styles.note}>
          Only the currency symbol changes. Saved amounts are not converted.
        </Text>
        <View accessibilityRole="radiogroup">
          {CURRENCIES.map((option) => (
            <OptionRow
              key={option.code}
              label={`${option.name} (${getShortLabel(option)})`}
              isSelected={option.code === currency.code}
              onPress={() => handleSelect(option)}
            />
          ))}
        </View>
      </BottomSheet>
    </>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    button: {
      height: BUTTON_HEIGHT,
      borderRadius: radius.pill,
      paddingHorizontal: spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
    },
    pressed: {
      backgroundColor: colors.primarySoft,
    },
    label: {
      ...textStyles.label,
      color: colors.primary,
    },
    note: {
      ...textStyles.caption,
      color: colors.textSecondary,
      marginBottom: spacing.sm,
    },
  });
