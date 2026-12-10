import { StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../hooks/useTheme';
import { spacing, textStyles, type ColorPalette } from '../../theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
}

/** In-content screen title used by tab screens (e.g. "Dashboard / Welcome back"). */
export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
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
