import { useHeaderHeight } from '@react-navigation/elements';
import { useRef } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  type TextInputInstance,
} from 'react-native';

import { useCurrency } from '../../hooks/useCurrency';
import { useTransactionForm } from '../../hooks/useTransactionForm';
import { useThemedStyles } from '../../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../../theme';
import type { Transaction, TransactionInput } from '../../types/transaction';
import { todayKey } from '../../utils/date';
import { TITLE_MAX_LENGTH } from '../../utils/validation';
import { Button } from '../common/Button';
import { DateField } from '../common/DateField';
import { TextField } from '../common/TextField';
import { CategoryField } from './CategoryField';
import { TypeToggle } from './TypeToggle';

interface TransactionFormProps {
  /** Pass a saved transaction to pre-fill the form (edit mode). */
  initialTransaction?: Transaction;
  submitLabel: string;
  /** Called with clean, validated data. Never called for invalid input. */
  onSubmit: (data: TransactionInput) => void;
}

/** Shared add / edit form. Must be rendered under a navigation header. */
export function TransactionForm({ initialTransaction, submitLabel, onSubmit }: TransactionFormProps) {
  const styles = useThemedStyles(createStyles);
  const { currency } = useCurrency();
  const { values, errors, formError, setField, submit } = useTransactionForm(initialTransaction);
  const amountRef = useRef<TextInputInstance>(null);
  // Expo apps are edge-to-edge, so the window does not resize for the keyboard:
  // use "padding" on both platforms, offset by the header above the form.
  const headerHeight = useHeaderHeight();

  const handleSubmit = () => {
    Keyboard.dismiss();
    const data = submit();
    if (data) {
      onSubmit(data);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <TypeToggle value={values.type} onChange={(type) => setField('type', type)} />

        <TextField
          label="Title"
          value={values.title}
          onChangeText={(text) => setField('title', text)}
          error={errors.title}
          placeholder="e.g. Groceries"
          maxLength={TITLE_MAX_LENGTH}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => amountRef.current?.focus()}
        />

        <TextField
          ref={amountRef}
          label={`Amount (${currency.symbol})`}
          value={values.amount}
          onChangeText={(text) => setField('amount', text)}
          error={errors.amount}
          placeholder="0.00"
          keyboardType="decimal-pad"
          returnKeyType="done"
        />

        <CategoryField
          type={values.type}
          value={values.category}
          onChange={(categoryId) => setField('category', categoryId)}
          error={errors.category}
        />

        <DateField
          label="Date"
          value={values.date}
          onChange={(dateKey) => setField('date', dateKey)}
          maximumDate={todayKey()}
          error={errors.date}
        />

        <TextField
          label="Description (optional)"
          value={values.description}
          onChangeText={(text) => setField('description', text)}
          placeholder="e.g. Weekly shopping"
          multiline
        />

        <Button label={submitLabel} onPress={handleSubmit} />

        {formError ? (
          <Text style={styles.formError} accessibilityLiveRegion="polite">
            {formError}
          </Text>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    flex: {
      flex: 1,
    },
    content: {
      gap: spacing.lg,
      paddingBottom: spacing.xl,
    },
    formError: {
      ...textStyles.body,
      color: colors.danger,
      textAlign: 'center',
    },
  });
