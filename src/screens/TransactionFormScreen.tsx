// Placeholder form. The shared add/edit form with validation is built in step 7.
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/common/Button';
import { ScreenContainer, STACK_SCREEN_EDGES } from '../components/common/ScreenContainer';
import { useTransaction } from '../hooks/useTransactions';
import { colors, spacing, textStyles } from '../theme';
import type { RootStackScreenProps } from '../types/navigation';

export function TransactionFormScreen({ navigation, route }: RootStackScreenProps<'TransactionForm'>) {
  const transactionId = route.params?.transactionId;
  const transaction = useTransaction(transactionId);
  const isEditMode = transactionId !== undefined;

  if (isEditMode && !transaction) {
    return (
      <ScreenContainer edges={STACK_SCREEN_EDGES}>
        <Text style={styles.message}>Transaction not found.</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={STACK_SCREEN_EDGES} scrollable>
      <Text style={styles.message}>
        {isEditMode ? `Editing "${transaction?.title}"` : 'New transaction'}
      </Text>
      <Text style={styles.note}>The form will be built in step 7.</Text>

      <View style={styles.actions}>
        {/* TODO(step-7): replace with the real save button. */}
        <Button label="Back (temporary)" variant="secondary" onPress={() => navigation.goBack()} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  message: {
    ...textStyles.sectionTitle,
    color: colors.textPrimary,
  },
  note: {
    ...textStyles.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  actions: {
    marginTop: spacing.xl,
  },
});
