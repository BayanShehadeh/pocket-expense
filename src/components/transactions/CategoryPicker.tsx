import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CATEGORY_NAME_MAX_LENGTH,
  resolveCategoryName,
  type Category,
} from '../../constants/categories';
import { useCategoryOptions } from '../../hooks/useCategoryOptions';
import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, spacing, textStyles, type ColorPalette } from '../../theme';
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
const OPEN_DURATION_MS = 250;
const CLOSE_DURATION_MS = 200;
const CLOSE_BUTTON_HIT_SLOP = 12;

/**
 * Bottom sheet with the preset categories of the type, the user's own categories
 * and an "Add new category" input. The gray overlay fades in while the sheet slides up.
 */
export function CategoryPicker({ visible, type, value, onSelect, onClose }: CategoryPickerProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const { presets, custom } = useCategoryOptions(type);
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [addError, setAddError] = useState<string | undefined>();

  // The Modal stays mounted until the closing animation has finished.
  const [isModalVisible, setIsModalVisible] = useState(visible);
  if (visible && !isModalVisible) {
    setIsModalVisible(true);
  }

  // 0 = closed, 1 = open. Drives the overlay opacity and the sheet position.
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.timing(progress, {
        toValue: 1,
        duration: OPEN_DURATION_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
      return;
    }
    Animated.timing(progress, {
      toValue: 0,
      duration: CLOSE_DURATION_MS,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setIsModalVisible(false);
        // Reset after the sheet is hidden, so the content does not jump while closing.
        setIsAdding(false);
        setNewName('');
        setAddError(undefined);
      }
    });
  }, [visible, progress]);

  const sheetTranslateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [windowHeight, 0],
  });

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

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

  const renderRow = (category: Category) => {
    const isSelected = category.id === value;
    return (
      <Pressable
        key={category.id}
        onPress={() => handleSelect(category.id)}
        accessibilityRole="radio"
        accessibilityState={{ selected: isSelected }}
        style={({ pressed }) => [styles.row, styles.rowDivider, pressed && styles.rowPressed]}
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
      visible={isModalVisible}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView style={styles.container} behavior="padding">
        <Animated.View style={[StyleSheet.absoluteFill, styles.overlay, { opacity: progress }]}>
          {/* Sibling of the sheet, so taps inside the sheet do not close it. */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={handleClose}
            accessibilityRole="button"
            accessibilityLabel="Close category list"
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            { paddingBottom: insets.bottom + spacing.lg, transform: [{ translateY: sheetTranslateY }] },
          ]}
          accessibilityViewIsModal
        >
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header">
              Select category
            </Text>
            <Pressable
              onPress={handleClose}
              hitSlop={CLOSE_BUTTON_HIT_SLOP}
              accessibilityRole="button"
              accessibilityLabel="Close"
              style={({ pressed }) => [styles.closeButton, pressed && styles.closeButtonPressed]}
            >
              <Ionicons name="close" size={fontSize.xl} color={colors.textSecondary} />
            </Pressable>
          </View>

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
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    overlay: {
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
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    title: {
      ...textStyles.sectionTitle,
      color: colors.textPrimary,
    },
    closeButton: {
      padding: spacing.xs,
      borderRadius: radius.pill,
    },
    closeButtonPressed: {
      backgroundColor: colors.background,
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
    },
    rowDivider: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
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
