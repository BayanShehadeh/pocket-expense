import { StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../../theme';
import { formatMonth } from '../../utils/date';
import { IconButton } from './IconButton';

interface MonthSwitcherProps {
  /** 'YYYY-MM' */
  month: string;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

/** Month name between two arrows, e.g. "‹ December 2026 ›". */
export function MonthSwitcher({ month, canGoNext, onPrevious, onNext }: MonthSwitcherProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <IconButton icon="chevron-back" label="Previous month" onPress={onPrevious} />
      <Text style={styles.month} accessibilityLiveRegion="polite">
        {formatMonth(month)}
      </Text>
      <IconButton
        icon="chevron-forward"
        label="Next month"
        onPress={onNext}
        disabled={!canGoNext}
      />
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    month: {
      ...textStyles.sectionTitle,
      flex: 1,
      marginHorizontal: spacing.sm,
      textAlign: 'center',
      color: colors.textPrimary,
    },
  });
