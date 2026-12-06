import type { TransactionType } from '../../types/transaction';
import { SegmentedControl, type SegmentOption } from '../common/SegmentedControl';

const TYPE_OPTIONS: readonly SegmentOption<TransactionType>[] = [
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

interface TypeToggleProps {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}

/** Income / Expense switch at the top of the transaction form. */
export function TypeToggle({ value, onChange }: TypeToggleProps) {
  return (
    <SegmentedControl
      options={TYPE_OPTIONS}
      value={value}
      onChange={onChange}
      accessibilityLabel="Transaction type"
    />
  );
}
