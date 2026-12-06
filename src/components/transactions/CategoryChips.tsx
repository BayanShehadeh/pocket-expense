import { StyleSheet, Text, View } from 'react-native';

import { getCategoriesByType } from '../../constants/categories';
import { colors, spacing, textStyles } from '../../theme';
import type { TransactionType } from '../../types/transaction';
import { Chip } from '../common/Chip';

interface CategoryChipsProps {
  type: TransactionType;
  /** Selected category id, or '' when none is selected. */
  value: string;
  onChange: (categoryId: string) => void;
  error?: string;
}

/** Category picker: shows the income or expense categories as chips. */
export function CategoryChips({ type, value, onChange, error }: CategoryChipsProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Category</Text>
      <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel="Category">
        {getCategoriesByType(type).map((category) => (
          <Chip
            key={category.id}
            label={category.label}
            selected={category.id === value}
            onPress={() => onChange(category.id)}
          />
        ))}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  label: {
    ...textStyles.label,
    color: colors.textSecondary,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  error: {
    ...textStyles.caption,
    color: colors.danger,
  },
});
