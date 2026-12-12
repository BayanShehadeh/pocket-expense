import { StyleSheet, Text, View } from 'react-native';

import { useCurrency } from '../../hooks/useCurrency';
import { useThemedStyles } from '../../hooks/useTheme';
import { fontSize, fontWeight, radius, shadows, spacing, textStyles, type ColorPalette } from '../../theme';
import type { TransactionSummary } from '../../types/transaction';
import { formatMoney } from '../../utils/money';
import { Card } from '../common/Card';

type SummaryCardsProps = TransactionSummary;

/** Balance card plus income and expense totals (dashboard header). */
export function SummaryCards({ balanceCents, incomeCents, expenseCents }: SummaryCardsProps) {
  const styles = useThemedStyles(createStyles);
  const { currency } = useCurrency();
  const balance = formatMoney(balanceCents, currency.symbol);
  const income = formatMoney(incomeCents, currency.symbol);
  const expenses = formatMoney(expenseCents, currency.symbol);

  return (
    <View style={styles.container}>
      <View style={styles.balanceCard} accessible accessibilityLabel={`Current balance ${balance}`}>
        <Text style={styles.balanceLabel}>Current balance</Text>
        <Text style={styles.balanceAmount} numberOfLines={1} adjustsFontSizeToFit>
          {balance}
        </Text>
      </View>

      <View style={styles.row}>
        <Card style={styles.totalCard}>
          <View accessible accessibilityLabel={`Income ${income}`}>
            <Text style={styles.totalLabel}>Income</Text>
            <Text style={[styles.totalAmount, styles.income]} numberOfLines={1} adjustsFontSizeToFit>
              {income}
            </Text>
          </View>
        </Card>
        <Card style={styles.totalCard}>
          <View accessible accessibilityLabel={`Expenses ${expenses}`}>
            <Text style={styles.totalLabel}>Expenses</Text>
            <Text style={[styles.totalAmount, styles.expense]} numberOfLines={1} adjustsFontSizeToFit>
              {expenses}
            </Text>
          </View>
        </Card>
      </View>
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
    row: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    totalCard: {
      flex: 1,
    },
    totalLabel: {
      ...textStyles.body,
      color: colors.textSecondary,
      marginBottom: spacing.xs,
    },
    totalAmount: {
      fontSize: fontSize.xl,
      fontWeight: fontWeight.bold,
    },
    income: {
      color: colors.income,
    },
    expense: {
      color: colors.expense,
    },
  });
