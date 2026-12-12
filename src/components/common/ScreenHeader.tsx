import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../../theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  /** Optional buttons shown on the right of the title (e.g. currency and theme). */
  action?: ReactNode;
}

/** In-content screen title used by tab screens (e.g. "Dashboard / Welcome back"). */
export function ScreenHeader({ title, subtitle, action }: ScreenHeaderProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {action}
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    texts: {
      flex: 1,
    },
    title: {
      ...textStyles.screenTitle,
      color: colors.textPrimary,
    },
    subtitle: {
      ...textStyles.body,
      color: colors.textSecondary,
      marginTop: spacing.xxs,
    },
  });
