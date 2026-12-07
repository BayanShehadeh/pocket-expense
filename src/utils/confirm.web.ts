// Web version of confirmDestructive. React Native's Alert.alert ignores buttons on web,
// so the browser's window.confirm is used instead.
// Metro picks this file automatically for the web platform.
import type { ConfirmDestructiveOptions } from './confirm';

export function confirmDestructive({ title, message, onConfirm }: ConfirmDestructiveOptions): void {
  if (window.confirm(`${title}\n\n${message}`)) {
    onConfirm();
  }
}
