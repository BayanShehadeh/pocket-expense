import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useThemedStyles } from '../../hooks/useTheme';
import { spacing, type ColorPalette } from '../../theme';

/** Tab screens draw their own title, so they need the top inset. */
export const TAB_SCREEN_EDGES: Edge[] = ['top', 'left', 'right'];
/** Stack screens have a native header that already handles the top inset. */
export const STACK_SCREEN_EDGES: Edge[] = ['bottom', 'left', 'right'];

interface ScreenContainerProps {
  children: ReactNode;
  /** Safe area edges to apply. Defaults to tab screen edges. */
  edges?: Edge[];
  /** Wraps content in a ScrollView. Use false for screens that render their own list. */
  scrollable?: boolean;
}

export function ScreenContainer({
  children,
  edges = TAB_SCREEN_EDGES,
  scrollable = false,
}: ScreenContainerProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      {scrollable ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={styles.content}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
  });
