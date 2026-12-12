import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getCategoryLabel } from '../../constants/categories';
import { useCurrency } from '../../hooks/useCurrency';
import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, spacing, textStyles, type ColorPalette } from '../../theme';
import type { Transaction } from '../../types/transaction';
import { formatShortDate } from '../../utils/date';
import { formatSignedAmount } from '../../utils/money';
import { cardSurfaceStyle } from '../common/Card';

interface TransactionListItemProps {
  transaction: Transaction;
  onPress: (transactionId: string) => void;
}

const ICON_BOX_SIZE = 40;

/** One transaction row: type icon, title, "Category | Date" and signed amount. */
export function TransactionListItem({ transaction, onPress }: TransactionListItemProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const { currency } = useCurrency();
  const isIncome = transaction.type === 'income';
  const amount = formatSignedAmount(transaction.amountCents, transaction.type, currency.symbol);
  const meta = `${getCategoryLabel(transaction.category)} | ${formatShortDate(transaction.date)}`;

  return (
    <Pressable
      onPress={() => onPress(transaction.id)}
      accessibilityRole="button"
      accessibilityLabel={`${transaction.title}, ${transaction.type}, ${amount}, ${meta.replace(' |', ',')}`}
      accessibilityHint="Opens transaction details"
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.iconBox}>
        <Ionicons name={isIncome ? 'add' : 'remove'} size={fontSize.lg} color={colors.primary} />
      </View>

      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>
          {transaction.title}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {meta}
        </Text>
      </View>

      <Text style={[styles.amount, isIncome ? styles.income : styles.expense]} numberOfLines={1}>
        {amount}
      </Text>
    </Pressable>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      ...cardSurfaceStyle(colors),
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    pressed: {
      backgroundColor: colors.background,
    },
    iconBox: {
      width: ICON_BOX_SIZE,
      height: ICON_BOX_SIZE,
      borderRadius: radius.sm,
      backgroundColor: colors.primarySoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    texts: {
      flex: 1,
      gap: spacing.xxs,
    },
    title: {
      ...textStyles.bodyStrong,
      color: colors.textPrimary,
    },
    meta: {
      ...textStyles.caption,
      color: colors.textSecondary,
    },
    amount: {
      ...textStyles.bodyStrong,
      flexShrink: 0,
    },
    income: {
      color: colors.income,
    },
    expense: {
      color: colors.expense,
    },
  });
