import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors } from '../../theme';

/** Full-screen spinner shown while saved data is loading. */
export function LoadingView() {
  return (
    <View style={styles.container} accessibilityLabel="Loading" accessibilityRole="progressbar">
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
