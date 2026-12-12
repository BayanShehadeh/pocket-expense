import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  CATEGORY_NAME_MAX_LENGTH,
  resolveCategoryName,
  type Category,
} from '../../constants/categories';
import { useCategoryOptions } from '../../hooks/useCategoryOptions';
import { useThemedStyles } from '../../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../../theme';
import type { TransactionType } from '../../types/transaction';
import { BottomSheet } from '../common/BottomSheet';
import { Button } from '../common/Button';
import { OptionRow } from '../common/OptionRow';
import { TextField } from '../common/TextField';

interface CategoryListProps {
  type: TransactionType;
  /** Selected category id, or '' when none is selected. */
  value: string;
  onSelect: (categoryId: string) => void;
}

interface CategoryPickerProps extends CategoryListProps {
  visible: boolean;
  onClose: () => void;
}

const ADD_ROW_MIN_HEIGHT = 48;

/**
 * Bottom sheet with the preset categories of the type, the user's own categories
 * and an "Add new category" input.
 */
export function CategoryPicker({ visible, onClose, ...listProps }: CategoryPickerProps) {
  return (
    <BottomSheet visible={visible} title="Select category" onClose={onClose}>
      <CategoryList {...listProps} />
    </BottomSheet>
  );
}

/** Sheet content. Separate so the "add" input resets each time the sheet is opened. */
function CategoryList({ type, value, onSelect }: CategoryListProps) {
  const styles = useThemedStyles(createStyles);
  const { presets, custom } = useCategoryOptions(type);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [addError, setAddError] = useState<string | undefined>();

  const handleSelect = (categoryId: string) => {
    Keyboard.dismiss();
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

  const renderRow = (category: Category) => (
    <OptionRow
      key={category.id}
      label={category.label}
      isSelected={category.id === value}
      onPress={() => handleSelect(category.id)}
    />
  );

  return (
    <>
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
          style={({ pressed }) => [styles.addRow, pressed && styles.addRowPressed]}
        >
          <Text style={styles.addLabel}>+ Add new category</Text>
        </Pressable>
      )}
    </>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    sectionTitle: {
      ...textStyles.label,
      color: colors.textSecondary,
      marginTop: spacing.lg,
      marginBottom: spacing.xs,
    },
    addRow: {
      minHeight: ADD_ROW_MIN_HEIGHT,
      justifyContent: 'center',
      paddingHorizontal: spacing.sm,
    },
    addRowPressed: {
      backgroundColor: colors.background,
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
