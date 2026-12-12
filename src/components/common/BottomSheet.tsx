import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme, useThemedStyles } from '../../hooks/useTheme';
import { fontSize, radius, spacing, textStyles, type ColorPalette } from '../../theme';

interface BottomSheetProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  /** Unmounted once the sheet is closed, so any state inside starts fresh next time. */
  children: ReactNode;
}

const SHEET_MAX_HEIGHT = '80%';
const OPEN_DURATION_MS = 250;
const CLOSE_DURATION_MS = 200;
const CLOSE_BUTTON_HIT_SLOP = 12;

/**
 * Sheet that slides up from the bottom while a gray overlay fades in.
 * The close button, a tap on the overlay and the Android back button close it.
 */
export function BottomSheet({ visible, title, onClose, children }: BottomSheetProps) {
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();

  // The Modal stays mounted until the closing animation has finished.
  const [isMounted, setIsMounted] = useState(visible);
  if (visible && !isMounted) {
    setIsMounted(true);
  }

  // 0 = closed, 1 = open. Drives the overlay opacity and the sheet position.
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.timing(progress, {
        toValue: 1,
        duration: OPEN_DURATION_MS,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
      return;
    }
    let isStillClosing = true;
    Animated.timing(progress, {
      toValue: 0,
      duration: CLOSE_DURATION_MS,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      // Also runs when the animation is interrupted, so the sheet can never stay stuck open.
      if (isStillClosing) {
        setIsMounted(false);
      }
    });
    // Runs when the sheet is opened again before it has finished closing.
    return () => {
      isStillClosing = false;
    };
  }, [visible, progress]);

  if (!isMounted) {
    return null;
  }

  const sheetTranslateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [windowHeight, 0],
  });

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  return (
    <Modal
      visible
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView style={styles.container} behavior="padding">
        <Animated.View style={[StyleSheet.absoluteFill, styles.overlay, { opacity: progress }]}>
          {/* Sibling of the sheet, so taps inside the sheet do not close it. */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={handleClose}
            accessibilityRole="button"
            accessibilityLabel={`Close: ${title}`}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            { paddingBottom: insets.bottom + spacing.lg, transform: [{ translateY: sheetTranslateY }] },
          ]}
          accessibilityViewIsModal
        >
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
            <Pressable
              onPress={handleClose}
              hitSlop={CLOSE_BUTTON_HIT_SLOP}
              accessibilityRole="button"
              accessibilityLabel="Close"
              style={({ pressed }) => [styles.closeButton, pressed && styles.closeButtonPressed]}
            >
              <Ionicons name="close" size={fontSize.xl} color={colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    overlay: {
      backgroundColor: colors.overlay,
    },
    sheet: {
      maxHeight: SHEET_MAX_HEIGHT,
      backgroundColor: colors.surface,
      borderTopLeftRadius: radius.lg,
      borderTopRightRadius: radius.lg,
      paddingTop: spacing.lg,
      paddingHorizontal: spacing.lg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    title: {
      ...textStyles.sectionTitle,
      color: colors.textPrimary,
    },
    closeButton: {
      padding: spacing.xs,
      borderRadius: radius.pill,
    },
    closeButtonPressed: {
      backgroundColor: colors.background,
    },
  });
