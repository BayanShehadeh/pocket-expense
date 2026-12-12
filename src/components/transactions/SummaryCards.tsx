import { StyleSheet, Text, View } from 'react-native';

import { useCurrency } from '../../hooks/useCurrency';
import { useThemedStyles } from '../../hooks/useTheme';
import { radius, shadows, spacing, textStyles, type ColorPalette } from '../../theme';
import type { TransactionSummary } from '../../types/transaction';
import { formatMoney } from '../../utils/money';
import { IncomeExpenseCards } from './IncomeExpenseCards';

type SummaryCardsProps = TransactionSummary;

/** Balance card plus income and expense totals (dashboard header). */
export function SummaryCards({ balanceCents, incomeCents, expenseCents }: SummaryCardsProps) {
  const styles = useThemedStyles(createStyles);
  const { currency } = useCurrency();
  const balance = formatMoney(balanceCents, currency.symbol);

  return (
    <View style={styles.container}>
      <View style={styles.balanceCard} accessible accessibilityLabel={`Current balance ${balance}`}>
        <Text style={styles.balanceLabel}>Current balance</Text>
        <Text style={styles.balanceAmount} numberOfLines={1} adjustsFontSizeToFit>
          {balance}
        </Text>
      </View>

      <IncomeExpenseCards incomeCents={incomeCents} expenseCents={expenseCents} />
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      gap: spacing.md,
    },
    balanceCard: {
      backgroundColor: colors.primary,
      borderRadius: radius.lg,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xl,
      gap: spacing.sm,
      ...shadows.raised,
    },
    balanceLabel: {
      ...textStyles.body,
      color: colors.onPrimaryMuted,
    },
    balanceAmount: {
      ...textStyles.amountLarge,
      color: colors.onPrimary,
    },
  });
