// Placeholder history. Search, type filter and empty states are built in step 6.
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/common/Button';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { useTransactionFilters } from '../hooks/useTransactionFilters';
import { colors, spacing, textStyles } from '../theme';
import type { MainTabScreenProps } from '../types/navigation';
import { formatShortDate } from '../utils/date';
import { formatSignedAmount } from '../utils/money';

export function HistoryScreen({ navigation }: MainTabScreenProps<'History'>) {
  const { filteredTransactions, isEmpty } = useTransactionFilters();

  return (
    <ScreenContainer scrollable>
      <ScreenHeader title="Transactions" subtitle="All your activity" />

      {isEmpty ? (
        <Text style={styles.empty}>No transactions yet</Text>
      ) : (
        <View style={styles.list}>
          {filteredTransactions.map((transaction) => (
            <Button
              key={transaction.id}
              variant="secondary"
              label={`${transaction.title} · ${formatShortDate(transaction.date)}  ${formatSignedAmount(transaction.amountCents, transaction.type)}`}
              onPress={() =>
                navigation.navigate('TransactionDetails', { transactionId: transaction.id })
              }
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  empty: {
    ...textStyles.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  list: {
    gap: spacing.sm,
  },
});
