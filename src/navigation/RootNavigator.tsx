import { NavigationContainer } from '@react-navigation/native';
import { useMemo } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoadingView } from '../components/common/LoadingView';
import { useTheme } from '../hooks/useTheme';
import { useTransactions } from '../hooks/useTransactions';
import { TransactionDetailsScreen } from '../screens/TransactionDetailsScreen';
import { TransactionFormScreen } from '../screens/TransactionFormScreen';
import type { RootStackParamList } from '../types/navigation';
import { createNavigationTheme } from './navigationTheme';
import { TabNavigator } from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isHydrated } = useTransactions();
  const { colors, isDark } = useTheme();
  const navigationTheme = useMemo(() => createNavigationTheme(colors, isDark), [colors, isDark]);

  // No screen renders until saved data is loaded, so totals never flash $0.
  if (!isHydrated) {
    return <LoadingView />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.textPrimary },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen
          name="TransactionForm"
          component={TransactionFormScreen}
          options={({ route }) => ({
            title: route.params?.transactionId ? 'Edit transaction' : 'Add transaction',
          })}
        />
        <Stack.Screen
          name="TransactionDetails"
          component={TransactionDetailsScreen}
          options={{ title: 'Transaction details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
