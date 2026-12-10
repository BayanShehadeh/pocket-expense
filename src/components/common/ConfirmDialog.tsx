import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../hooks/useTheme';
import { radius, shadows, spacing, textStyles, type ColorPalette } from '../../theme';
import { Button } from './Button';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  /** Label of the destructive action, e.g. "Delete". */
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  /** Called by the Cancel button, a tap outside the card and the Android back button. */
  onCancel: () => void;
}

const MAX_DIALOG_WIDTH = 400;

/**
 * Confirmation dialog for destructive actions. Looks the same on Android, iOS and web,
 * unlike the native Alert. The destructive action comes first, Cancel second.
 */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const styles = useThemedStyles(createStyles);
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        {/* Sibling of the card, so taps on the card do not close the dialog. */}
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onCancel}
          accessibilityRole="button"
          accessibilityLabel={cancelLabel}
        />

        <View style={styles.card} accessibilityViewIsModal>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.actions}>
            <Button label={confirmLabel} variant="danger" onPress={onConfirm} />
            <Button label={cancelLabel} variant="secondary" onPress={onCancel} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: colors.overlay,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xl,
    },
    card: {
      width: '100%',
      maxWidth: MAX_DIALOG_WIDTH,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: radius.lg,
      padding: spacing.xl,
      ...shadows.raised,
    },
    title: {
      ...textStyles.sectionTitle,
      color: colors.textPrimary,
    },
    message: {
      ...textStyles.body,
      color: colors.textSecondary,
      marginTop: spacing.sm,
    },
    actions: {
      marginTop: spacing.xl,
      gap: spacing.md,
    },
  });
