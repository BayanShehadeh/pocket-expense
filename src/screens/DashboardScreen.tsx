import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { SummaryCards } from '../components/transactions/SummaryCards';
import { TransactionListItem } from '../components/transactions/TransactionListItem';
import { useTransactions } from '../hooks/useTransactions';
import { useTransactionSummary } from '../hooks/useTransactionSummary';
import { colors, spacing, textStyles } from '../theme';
import type { MainTabScreenProps } from '../types/navigation';
import { createSampleTransactionInput } from '../utils/devSamples';

export function DashboardScreen({ navigation }: MainTabScreenProps<'Dashboard'>) {
  const { balanceCents, incomeCents, expenseCents, recentTransactions } = useTransactionSummary();
  // TODO(step-7): remove together with the temporary sample button below.
  const { transactions, addTransaction } = useTransactions();

  const openDetails = (transactionId: string) =>
    navigation.navigate('TransactionDetails', { transactionId });

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title="Dashboard" subtitle="Welcome back" />

      <SummaryCards
        balanceCents={balanceCents}
        incomeCents={incomeCents}
        expenseCents={expenseCents}
      />

      <View style={styles.actions}>
        <Button label="+ Add transaction" onPress={() => navigation.navigate('TransactionForm')} />
        {/* TODO(step-7): remove this temporary button once the form can save. */}
        <Button
          label="Add sample transaction (temporary)"
          variant="secondary"
          onPress={() => addTransaction(createSampleTransactionInput(transactions.length))}
        />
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

const styles = StyleSheet.create({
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
