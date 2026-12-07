import { Alert } from 'react-native';

export interface ConfirmDestructiveOptions {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
}

/** Asks the user to confirm a destructive action. Cancel does nothing. */
export function confirmDestructive({ title, message, confirmLabel, onConfirm }: ConfirmDestructiveOptions): void {
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
}
