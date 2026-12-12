import { StyleSheet, Text, View } from 'react-native';

import { useCurrency } from '../../hooks/useCurrency';
import { useThemedStyles } from '../../hooks/useTheme';
import { fontSize, fontWeight, spacing, textStyles, type ColorPalette } from '../../theme';
import { formatMoney } from '../../utils/money';
import { Card } from '../common/Card';

interface IncomeExpenseCardsProps {
  incomeCents: number;
  expenseCents: number;
}

/** Income and expense totals side by side (dashboard and statistics). */
export function IncomeExpenseCards({ incomeCents, expenseCents }: IncomeExpenseCardsProps) {
  const styles = useThemedStyles(createStyles);
  const { currency } = useCurrency();
  const income = formatMoney(incomeCents, currency.symbol);
  const expenses = formatMoney(expenseCents, currency.symbol);

  return (
    <View style={styles.row}>
      <Card style={styles.card}>
        <View accessible accessibilityLabel={`Income ${income}`}>
          <Text style={styles.label}>Income</Text>
          <Text style={[styles.amount, styles.income]} numberOfLines={1} adjustsFontSizeToFit>
            {income}
          </Text>
        </View>
      </Card>
      <Card style={styles.card}>
        <View accessible accessibilityLabel={`Expenses ${expenses}`}>
          <Text style={styles.label}>Expenses</Text>
          <Text style={[styles.amount, styles.expense]} numberOfLines={1} adjustsFontSizeToFit>
            {expenses}
          </Text>
        </View>
      </Card>
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    card: {
      flex: 1,
    },
    label: {
      ...textStyles.body,
      color: colors.textSecondary,
      marginBottom: spacing.xs,
    },
    amount: {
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
