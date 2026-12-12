import { useState } from 'react';

import { shareCsv } from '../services/export/shareCsv';
import { buildCsv } from '../utils/csv';
import { todayKey } from '../utils/date';
import { useCurrency } from './useCurrency';
import { useTransactions } from './useTransactions';

export interface CsvExportResult {
  /** Exports all transactions, not only the ones matching the filters. */
  exportCsv: () => Promise<void>;
  /** True while the file is prepared and shared. Prevents a second tap. */
  isExporting: boolean;
  /** Message to show after a failed export, otherwise null. */
  exportError: string | null;
}

export function useCsvExport(): CsvExportResult {
  const { transactions } = useTransactions();
  const { currency } = useCurrency();
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportCsv = async () => {
    setIsExporting(true);
    setExportError(null);
    try {
      await shareCsv(`pocket-expense-${todayKey()}.csv`, buildCsv(transactions, currency.code));
    } catch (error: unknown) {
      console.error('Failed to export transactions', error);
      setExportError('Could not export the transactions. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return { exportCsv, isExporting, exportError };
}
