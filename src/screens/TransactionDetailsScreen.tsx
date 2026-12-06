// Placeholder details. The final layout and delete with confirmation are built in step 8.
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/common/Button';
import { ScreenContainer, STACK_SCREEN_EDGES } from '../components/common/ScreenContainer';
import { getCategoryLabel } from '../constants/categories';
import { useTransaction } from '../hooks/useTransactions';
import { colors, spacing, textStyles } from '../theme';
import type { RootStackScreenProps } from '../types/navigation';
import { formatLongDate } from '../utils/date';
import { formatSignedAmount } from '../utils/money';

export function TransactionDetailsScreen({
  navigation,
  route,
}: RootStackScreenProps<'TransactionDetails'>) {
  const { transactionId } = route.params;
  const transaction = useTransaction(transactionId);

  if (!transaction) {
    return (
      <ScreenContainer edges={STACK_SCREEN_EDGES}>
        <Text style={styles.title}>Transaction not found.</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={STACK_SCREEN_EDGES} scrollable>
      <Text style={styles.title}>{transaction.title}</Text>
      <Text style={styles.amount}>
        {formatSignedAmount(transaction.amountCents, transaction.type)}
      </Text>
      <Text style={styles.detail}>Category: {getCategoryLabel(transaction.category)}</Text>
      <Text style={styles.detail}>Date: {formatLongDate(transaction.date)}</Text>
      {transaction.description ? (
        <Text style={styles.detail}>Description: {transaction.description}</Text>
      ) : null}

      <View style={styles.actions}>
        <Button
          label="Edit transaction"
          onPress={() => navigation.navigate('TransactionForm', { transactionId })}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...textStyles.sectionTitle,
    color: colors.textPrimary,
  },
  amount: {
    ...textStyles.amountLarge,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  detail: {
    ...textStyles.body,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  actions: {
    marginTop: spacing.xl,
  },
});
