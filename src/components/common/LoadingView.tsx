import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import type { ColorPalette } from '../../theme';

/** Full-screen spinner shown while saved data is loading. */
export function LoadingView() {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  return (
    <View style={styles.container} accessibilityLabel="Loading" accessibilityRole="progressbar">
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
    },
  });
