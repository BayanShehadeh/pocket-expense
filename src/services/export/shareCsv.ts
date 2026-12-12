import { File, Paths } from 'expo-file-system';
import { isAvailableAsync, shareAsync } from 'expo-sharing';

/**
 * Saves the CSV as a temporary file and opens the share sheet of the phone.
 * The web version is in shareCsv.web.ts.
 */
export async function shareCsv(fileName: string, csv: string): Promise<void> {
  if (!(await isAvailableAsync())) {
    throw new Error('Sharing is not available on this device.');
  }
  const file = new File(Paths.cache, fileName);
  file.create({ overwrite: true });
  file.write(csv);
  await shareAsync(file.uri, {
    mimeType: 'text/csv',
    dialogTitle: 'Export transactions',
  });
}
