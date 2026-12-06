import { useCallback } from 'react';
import { FlatList, StyleSheet, View, type ListRenderItem } from 'react-native';

import { EmptyState } from '../components/common/EmptyState';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { ScreenHeader } from '../components/common/ScreenHeader';
import { SearchField } from '../components/common/SearchField';
import { SegmentedControl, type SegmentOption } from '../components/common/SegmentedControl';
import { TransactionListItem } from '../components/transactions/TransactionListItem';
import { useTransactionFilters } from '../hooks/useTransactionFilters';
import { spacing } from '../theme';
import type { MainTabScreenProps } from '../types/navigation';
import type { Transaction, TransactionTypeFilter } from '../types/transaction';

const TYPE_FILTER_OPTIONS: readonly SegmentOption<TransactionTypeFilter>[] = [
  { value: 'all', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

export function HistoryScreen({ navigation }: MainTabScreenProps<'History'>) {
  const { query, setQuery, type, setType, resetFilters, filteredTransactions, isEmpty } =
    useTransactionFilters();

  const openDetails = useCallback(
    (transactionId: string) => navigation.navigate('TransactionDetails', { transactionId }),
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<Transaction>>(
    ({ item }) => <TransactionListItem transaction={item} onPress={openDetails} />,
    [openDetails],
  );

  const emptyState = isEmpty ? (
    <EmptyState
      title="No transactions yet"
      message="Add your first income or expense."
      actionLabel="+ Add transaction"
      onAction={() => navigation.navigate('TransactionForm')}
    />
  ) : (
    <EmptyState
      title="No matching transactions"
      message="Try a different search or filter."
      actionLabel="Reset filters"
      onAction={resetFilters}
    />
  );

  return (
    <ScreenContainer>
      <ScreenHeader title="Transactions" subtitle="All your activity" />

      <View style={styles.controls}>
        <SearchField value={query} onChangeText={setQuery} placeholder="Search transactions..." />
        {/* The type filter is hidden on first use (page 6 mockup shows search only). */}
        {isEmpty ? null : (
          <SegmentedControl
            options={TYPE_FILTER_OPTIONS}
            value={type}
            onChange={setType}
            accessibilityLabel="Filter by transaction type"
          />
        )}
      </View>

      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={ListSeparator}
        ListEmptyComponent={emptyState}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      />
    </ScreenContainer>
  );
}

function ListSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  controls: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  separator: {
    height: spacing.sm,
  },
});
