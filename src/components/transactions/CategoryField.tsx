import { useState } from 'react';
import { Keyboard } from 'react-native';

import { getCategoryLabel } from '../../constants/categories';
import type { TransactionType } from '../../types/transaction';
import { SelectField } from '../common/SelectField';
import { CategoryPicker } from './CategoryPicker';

interface CategoryFieldProps {
  type: TransactionType;
  /** Selected category id, or '' when none is selected. */
  value: string;
  onChange: (categoryId: string) => void;
  error?: string;
}

/** Category input of the transaction form: a select field that opens the category sheet. */
export function CategoryField({ type, value, onChange, error }: CategoryFieldProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const openPicker = () => {
    Keyboard.dismiss();
    setIsPickerOpen(true);
  };

  const handleSelect = (categoryId: string) => {
    onChange(categoryId);
    setIsPickerOpen(false);
  };

  return (
    <>
      <SelectField
        label="Category"
        value={value === '' ? undefined : getCategoryLabel(value)}
        placeholder="Select category"
        onPress={openPicker}
        error={error}
      />
      <CategoryPicker
        visible={isPickerOpen}
        type={type}
        value={value}
        onSelect={handleSelect}
        onClose={() => setIsPickerOpen(false)}
      />
    </>
  );
}
