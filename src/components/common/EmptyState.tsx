import { StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../../theme';
import { Button } from './Button';
import { Card } from './Card';

interface EmptyStateProps {
  title: string;
  message: string;
  /** Optional call to action, e.g. "+ Add transaction" or "Reset filters". */
  actionLabel?: string;
  onAction?: () => void;
}

/** Friendly message shown instead of an empty list. */
export function EmptyState({ title, message, actionLabel, onAction }: EmptyStateProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <Card>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
      {actionLabel && onAction ? (
        <View style={styles.action}>
          <Button label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </Card>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    content: {
      alignItems: 'center',
      paddingVertical: spacing.md,
      gap: spacing.sm,
    },
    title: {
      ...textStyles.sectionTitle,
      color: colors.textPrimary,
      textAlign: 'center',
    },
    message: {
      ...textStyles.body,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    action: {
      marginTop: spacing.md,
    },
  });
