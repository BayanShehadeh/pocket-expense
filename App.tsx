import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { TransactionsProvider } from './src/context/TransactionsContext';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <TransactionsProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </TransactionsProvider>
    </SafeAreaProvider>
  );
}
