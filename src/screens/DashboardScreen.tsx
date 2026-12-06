// Placeholder dashboard. The final UI (summary cards, list items) is built in step 6.
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/common/Button';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { useTransactions } from '../hooks/useTransactions';
import { useTransactionSummary } from '../hooks/useTransactionSummary';
import { colors, spacing, textStyles } from '../theme';
import type { MainTabScreenProps } from '../types/navigation';
import { createSampleTransactionInput } from '../utils/devSamples';
import { formatMoney, formatSignedAmount } from '../utils/money';

export function DashboardScreen({ navigation }: MainTabScreenProps<'Dashboard'>) {
  const { balanceCents, incomeCents, expenseCents, recentTransactions } = useTransactionSummary();
  const { transactions, addTransaction } = useTransactions();

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title="Dashboard" subtitle="Welcome back" />

      <Text style={styles.label}>Current balance</Text>
      <Text style={styles.balance}>{formatMoney(balanceCents)}</Text>
      <Text style={styles.meta}>
        Income {formatMoney(incomeCents)} · Expenses {formatMoney(expenseCents)}
      </Text>

      <View style={styles.actions}>
        <Button label="+ Add transaction" onPress={() => navigation.navigate('TransactionForm')} />
        {/* TODO(step-7): remove this temporary button once the form can save. */}
        <Button
          label="Add sample transaction (temporary)"
          variant="secondary"
          onPress={() => addTransaction(createSampleTransactionInput(transactions.length))}
        />
      </View>

      <Text style={styles.sectionTitle}>Recent transactions</Text>
      <View style={styles.list}>
        {recentTransactions.map((transaction) => (
          <Button
            key={transaction.id}
            variant="secondary"
            label={`${transaction.title}  ${formatSignedAmount(transaction.amountCents, transaction.type)}`}
            onPress={() =>
              navigation.navigate('TransactionDetails', { transactionId: transaction.id })
            }
          />
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  label: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
  balance: {
    ...textStyles.amountLarge,
    color: colors.textPrimary,
  },
  meta: {
    ...textStyles.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  actions: {
    gap: spacing.sm,
    marginVertical: spacing.xl,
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
