import { StyleSheet, Text, View } from 'react-native';

import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { MonthSwitcher } from '../components/common/MonthSwitcher';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { CategoryChart } from '../components/transactions/CategoryChart';
import { IncomeExpenseCards } from '../components/transactions/IncomeExpenseCards';
import { useCurrency } from '../hooks/useCurrency';
import { useMonthlyStatistics } from '../hooks/useMonthlyStatistics';
import { useThemedStyles } from '../hooks/useTheme';
import { fontSize, fontWeight, spacing, textStyles, type ColorPalette } from '../theme';
import { formatDifference } from '../utils/money';

export function StatisticsScreen() {
  const styles = useThemedStyles(createStyles);
  const { currency } = useCurrency();
  const {
    month,
    incomeCents,
    expenseCents,
    balanceCents,
    categoryTotals,
    isEmpty,
    canGoNext,
    goToPreviousMonth,
    goToNextMonth,
  } = useMonthlyStatistics();
  const net = formatDifference(balanceCents, currency.symbol);

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title="Statistics" subtitle="Your monthly summary" />

      <View style={styles.content}>
        <MonthSwitcher
          month={month}
          canGoNext={canGoNext}
          onPrevious={goToPreviousMonth}
          onNext={goToNextMonth}
        />

        {isEmpty ? (
          <EmptyState
            title="No transactions this month"
            message="Choose another month or add a transaction."
          />
        ) : (
          <>
            <IncomeExpenseCards incomeCents={incomeCents} expenseCents={expenseCents} />
            <Card>
              <View style={styles.netRow} accessible accessibilityLabel={`Net this month ${net}`}>
                <Text style={styles.netLabel}>Net this month</Text>
                <Text
                  style={[
                    styles.netAmount,
                    balanceCents > 0 && styles.positive,
                    balanceCents < 0 && styles.negative,
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {net}
                </Text>
              </View>
            </Card>

            <Text style={styles.sectionTitle} accessibilityRole="header">
              Spending by category
            </Text>
            {categoryTotals.length === 0 ? (
              <EmptyState
                title="No expenses this month"
                message="Your spending by category will appear here."
              />
            ) : (
              <CategoryChart totals={categoryTotals} />
            )}
          </>
        )}
      </View>
    </ScreenContainer>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    content: {
      gap: spacing.md,
    },
    netRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    netLabel: {
      ...textStyles.body,
      color: colors.textSecondary,
    },
    netAmount: {
      flexShrink: 1,
      fontSize: fontSize.xl,
      fontWeight: fontWeight.bold,
      color: colors.textPrimary,
    },
    sectionTitle: {
      ...textStyles.sectionTitle,
      color: colors.textPrimary,
      marginTop: spacing.md,
    },
    positive: {
      color: colors.income,
    },
    negative: {
      color: colors.expense,
    },
  });
