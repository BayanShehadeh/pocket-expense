import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CATEGORY_NAME_MAX_LENGTH,
  resolveCategoryName,
  type Category,
} from '../../constants/categories';
import { useCategoryOptions } from '../../hooks/useCategoryOptions';
import { colors, fontSize, radius, spacing, textStyles } from '../../theme';
import type { TransactionType } from '../../types/transaction';
import { Button } from '../common/Button';
import { TextField } from '../common/TextField';

interface CategoryPickerProps {
  visible: boolean;
  type: TransactionType;
  /** Selected category id, or '' when none is selected. */
  value: string;
  onSelect: (categoryId: string) => void;
  onClose: () => void;
}

const SHEET_MAX_HEIGHT = '80%';
const ROW_MIN_HEIGHT = 48;

/**
 * Bottom sheet with the preset categories of the type, the user's own categories
 * and an "Add new category" input.
 */
export function CategoryPicker({ visible, type, value, onSelect, onClose }: CategoryPickerProps) {
  const { presets, custom } = useCategoryOptions(type);
  const insets = useSafeAreaInsets();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [addError, setAddError] = useState<string | undefined>();

  const resetAddForm = () => {
    setIsAdding(false);
    setNewName('');
    setAddError(undefined);
  };

  const handleClose = () => {
    resetAddForm();
    onClose();
  };

  const handleSelect = (categoryId: string) => {
    resetAddForm();
    onSelect(categoryId);
  };

  const handleAdd = () => {
    const categoryId = resolveCategoryName(
      newName,
      type,
      custom.map((category) => category.id),
    );
    if (categoryId === null) {
      setAddError('Enter a category name.');
      return;
    }
    handleSelect(categoryId);
  };

  const renderRow = (category: Category) => {
    const isSelected = category.id === value;
    return (
      <Pressable
        key={category.id}
        onPress={() => handleSelect(category.id)}
        accessibilityRole="radio"
        accessibilityState={{ selected: isSelected }}
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      >
        <Text style={[styles.rowLabel, isSelected && styles.rowLabelSelected]} numberOfLines={1}>
          {category.label}
        </Text>
        {isSelected ? (
          <Ionicons name="checkmark" size={fontSize.lg} color={colors.primary} />
        ) : null}
      </Pressable>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView style={styles.backdrop} behavior="padding">
        {/* Sibling of the sheet, so taps inside the sheet do not close it. */}
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={handleClose}
          accessibilityRole="button"
          accessibilityLabel="Close category list"
        />

        <View
          style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}
          accessibilityViewIsModal
        >
          <Text style={styles.title} accessibilityRole="header">
            Select category
          </Text>

          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View accessibilityRole="radiogroup">{presets.map(renderRow)}</View>

            {custom.length > 0 ? (
              <>
                <Text style={styles.sectionTitle}>Your categories</Text>
                <View accessibilityRole="radiogroup">{custom.map(renderRow)}</View>
              </>
            ) : null}

            {isAdding ? (
              <View style={styles.addForm}>
                <TextField
                  label="New category"
                  value={newName}
                  onChangeText={(text) => {
                    setNewName(text);
                    setAddError(undefined);
                  }}
                  error={addError}
                  placeholder="e.g. Rent"
                  maxLength={CATEGORY_NAME_MAX_LENGTH}
                  autoFocus
                  autoCapitalize="words"
                  returnKeyType="done"
                  onSubmitEditing={handleAdd}
                />
                <Button label="Add category" onPress={handleAdd} />
              </View>
            ) : (
              <Pressable
                onPress={() => setIsAdding(true)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              >
                <Text style={styles.addLabel}>+ Add new category</Text>
              </Pressable>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.overlay,
  },
  sheet: {
    maxHeight: SHEET_MAX_HEIGHT,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  title: {
    ...textStyles.sectionTitle,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...textStyles.label,
    color: colors.textSecondary,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  row: {
    minHeight: ROW_MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  rowPressed: {
    backgroundColor: colors.background,
  },
  rowLabel: {
    ...textStyles.body,
    flex: 1,
    color: colors.textPrimary,
  },
  rowLabelSelected: {
    ...textStyles.bodyStrong,
    color: colors.primary,
  },
  addLabel: {
    ...textStyles.bodyStrong,
    color: colors.primary,
  },
  addForm: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
});
