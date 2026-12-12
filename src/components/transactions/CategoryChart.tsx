import { StyleSheet, Text, View } from 'react-native';

import { getCategoryLabel } from '../../constants/categories';
import { useCurrency } from '../../hooks/useCurrency';
import { useThemedStyles } from '../../hooks/useTheme';
import { radius, spacing, textStyles, type ColorPalette } from '../../theme';
import type { CategoryTotal } from '../../types/transaction';
import { formatMoney } from '../../utils/money';
import { formatShare } from '../../utils/transactions';
import { Card } from '../common/Card';

interface CategoryChartProps {
  /** Highest amount first, see calculateCategoryTotals. */
  totals: readonly CategoryTotal[];
}

const BAR_HEIGHT = 8;

/** Horizontal bar chart: one bar per category, as long as its share of the expenses. */
export function CategoryChart({ totals }: CategoryChartProps) {
  const styles = useThemedStyles(createStyles);
  const { currency } = useCurrency();

  return (
    <Card>
      <View style={styles.list}>
        {totals.map(({ category, amountCents, share }) => {
          const label = getCategoryLabel(category);
          const amount = formatMoney(amountCents, currency.symbol);
          const percent = formatShare(share);
          return (
            <View key={category} accessible accessibilityLabel={`${label}, ${amount}, ${percent}`}>
              <View style={styles.texts}>
                <Text style={styles.label} numberOfLines={1}>
                  {label}
                </Text>
                <Text style={styles.amount}>
                  {amount} · {percent}
                </Text>
              </View>
              <View style={styles.track}>
                <View style={[styles.bar, { width: `${share * 100}%` }]} />
              </View>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    list: {
      gap: spacing.lg,
    },
    texts: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: spacing.md,
      marginBottom: spacing.sm,
    },
    label: {
      ...textStyles.bodyStrong,
      flex: 1,
      color: colors.textPrimary,
    },
    amount: {
      ...textStyles.body,
      color: colors.textSecondary,
    },
    track: {
      height: BAR_HEIGHT,
      borderRadius: radius.pill,
      backgroundColor: colors.primarySoft,
      overflow: 'hidden',
    },
    bar: {
      height: BAR_HEIGHT,
      // Keeps a very small share visible.
      minWidth: BAR_HEIGHT,
      borderRadius: radius.pill,
      backgroundColor: colors.primary,
    },
  });
