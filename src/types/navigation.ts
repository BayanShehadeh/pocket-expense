import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type MainTabParamList = {
  Dashboard: undefined;
  History: undefined;
  Statistics: undefined;
};

// Pass ids only, never whole transaction objects.
export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  /** Without transactionId the form is in "add" mode. */
  TransactionForm: { transactionId?: string } | undefined;
  TransactionDetails: { transactionId: string };
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

// Types useNavigation() globally without passing generics.
declare global {
  namespace ReactNavigation {
    // Must be an interface (not a type alias) so TypeScript merges it into React Navigation's types.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
