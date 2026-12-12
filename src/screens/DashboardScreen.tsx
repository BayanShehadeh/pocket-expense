import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/common/Button';
import { CurrencySelector } from '../components/common/CurrencySelector';
import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { ThemeToggleButton } from '../components/common/ThemeToggleButton';
import { SummaryCards } from '../components/transactions/SummaryCards';
import { TransactionListItem } from '../components/transactions/TransactionListItem';
import { useTransactionSummary } from '../hooks/useTransactionSummary';
import { useThemedStyles } from '../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../theme';
import type { MainTabScreenProps } from '../types/navigation';

export function DashboardScreen({ navigation }: MainTabScreenProps<'Dashboard'>) {
  const styles = useThemedStyles(createStyles);
  const { balanceCents, incomeCents, expenseCents, recentTransactions } = useTransactionSummary();

  const openDetails = (transactionId: string) =>
    navigation.navigate('TransactionDetails', { transactionId });

  return (
    <ScreenContainer scrollable>
      <ScreenHeader
        title="Dashboard"
        subtitle="Welcome back"
        action={
          <View style={styles.headerActions}>
            <CurrencySelector />
            <ThemeToggleButton />
          </View>
        }
      />

      <SummaryCards
        balanceCents={balanceCents}
        incomeCents={incomeCents}
        expenseCents={expenseCents}
      />

      <View style={styles.actions}>
        <Button label="+ Add transaction" onPress={() => navigation.navigate('TransactionForm')} />
      </View>

      <Text style={styles.sectionTitle} accessibilityRole="header">
        Recent transactions
      </Text>

      {recentTransactions.length === 0 ? (
        <EmptyState title="No transactions yet" message="Add your first income or expense." />
      ) : (
        <View style={styles.list}>
          {recentTransactions.map((transaction) => (
            <TransactionListItem
              key={transaction.id}
              transaction={transaction}
              onPress={openDetails}
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    headerActions: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    actions: {
      gap: spacing.sm,
      marginTop: spacing.lg,
      marginBottom: spacing.xl,
    },
    sectionTitle: {
      ...textStyles.sectionTitle,
      color: colors.textPrimary,
      marginBottom: spacing.md,
    },
    list: {
      gap: spacing.sm,
    },
  });
