import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer, STACK_SCREEN_EDGES } from '../components/common/ScreenContainer';
import { TransactionForm } from '../components/transactions/TransactionForm';
import { useTransaction, useTransactions } from '../hooks/useTransactions';
import type { RootStackScreenProps } from '../types/navigation';
import type { TransactionInput } from '../types/transaction';

/** Add mode without a transactionId, edit mode with one. */
export function TransactionFormScreen({ navigation, route }: RootStackScreenProps<'TransactionForm'>) {
  const transactionId = route.params?.transactionId;
  const transaction = useTransaction(transactionId);
  const { addTransaction, updateTransaction } = useTransactions();
  const isEditMode = transactionId !== undefined;

  if (isEditMode && !transaction) {
    return (
      <ScreenContainer edges={STACK_SCREEN_EDGES}>
        <EmptyState
          title="Transaction not found"
          message="It may have been deleted."
          actionLabel="Go back"
          onAction={() => navigation.goBack()}
        />
      </ScreenContainer>
    );
  }

  const handleSubmit = (data: TransactionInput) => {
    if (isEditMode) {
      updateTransaction(transactionId, data);
    } else {
      addTransaction(data);
    }
    // Totals and lists update automatically from the context.
    navigation.goBack();
  };

  return (
    <ScreenContainer edges={STACK_SCREEN_EDGES}>
      <TransactionForm
        key={transactionId ?? 'new'}
        initialTransaction={transaction}
        submitLabel={isEditMode ? 'Save changes' : 'Save transaction'}
        onSubmit={handleSubmit}
      />
    </ScreenContainer>
  );
}
