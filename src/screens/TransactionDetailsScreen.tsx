import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer, STACK_SCREEN_EDGES } from '../components/common/ScreenContainer';
import { getCategoryLabel } from '../constants/categories';
import { useCurrency } from '../hooks/useCurrency';
import { useTransaction, useTransactions } from '../hooks/useTransactions';
import { useTheme, useThemedStyles } from '../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../theme';
import type { RootStackScreenProps } from '../types/navigation';
import type { TransactionType } from '../types/transaction';
import { formatLongDate } from '../utils/date';
import { formatSignedAmount } from '../utils/money';

const TYPE_LABELS: Record<TransactionType, string> = {
  income: 'Income',
  expense: 'Expense',
};

export function TransactionDetailsScreen({
  navigation,
  route,
}: RootStackScreenProps<'TransactionDetails'>) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const { currency } = useCurrency();
  const { transactionId } = route.params;
  const transaction = useTransaction(transactionId);
  const { deleteTransaction } = useTransactions();
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  // Prevents a "not found" flash while the screen animates out after a delete.
  const [isDeleting, setIsDeleting] = useState(false);

  if (!transaction) {
    return (
      <ScreenContainer edges={STACK_SCREEN_EDGES}>
        {isDeleting ? null : (
          <EmptyState
            title="Transaction not found"
            message="It may have been deleted."
            actionLabel="Go back"
            onAction={() => navigation.goBack()}
          />
        )}
      </ScreenContainer>
    );
  }

  const handleConfirmDelete = () => {
    setIsConfirmVisible(false);
    setIsDeleting(true);
    // Totals and lists update automatically from the context.
    deleteTransaction(transactionId);
    navigation.goBack();
  };

  const amountColor = transaction.type === 'income' ? colors.income : colors.expense;

  return (
    <ScreenContainer edges={STACK_SCREEN_EDGES} scrollable>
      <Text style={styles.typeLabel}>{TYPE_LABELS[transaction.type]}</Text>

      <Card>
        <Text style={styles.title}>{transaction.title}</Text>
        <Text style={[styles.amount, { color: amountColor }]}>
          {formatSignedAmount(transaction.amountCents, transaction.type, currency.symbol)}
        </Text>
      </Card>

      <View style={styles.fields}>
        <DetailField label="Category" value={getCategoryLabel(transaction.category)} />
        <DetailField label="Date" value={formatLongDate(transaction.date)} />
        {transaction.description ? (
          <DetailField label="Description" value={transaction.description} />
        ) : null}
      </View>

      <View style={styles.actions}>
        <Button
          label="Edit transaction"
          onPress={() => navigation.navigate('TransactionForm', { transactionId })}
        />
        <Button
          label="Delete transaction"
          variant="danger"
          onPress={() => setIsConfirmVisible(true)}
        />
      </View>

      <ConfirmDialog
        visible={isConfirmVisible}
        title="Delete transaction?"
        message="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsConfirmVisible(false)}
      />
    </ScreenContainer>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    typeLabel: {
      ...textStyles.label,
      color: colors.textSecondary,
      marginBottom: spacing.md,
    },
    title: {
      ...textStyles.sectionTitle,
      color: colors.textPrimary,
      marginBottom: spacing.xs,
    },
    amount: {
      ...textStyles.amountLarge,
    },
    fields: {
      marginTop: spacing.xl,
      gap: spacing.lg,
    },
    field: {
      gap: spacing.xs,
    },
    fieldLabel: {
      ...textStyles.label,
      color: colors.textSecondary,
    },
    fieldValue: {
      ...textStyles.body,
      color: colors.textPrimary,
    },
    actions: {
      marginTop: spacing.xxl,
      gap: spacing.md,
    },
  });
