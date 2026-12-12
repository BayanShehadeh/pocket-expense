import { useTheme } from '../../hooks/useTheme';
import { IconButton } from './IconButton';

/** Switches between light and dark mode: shows a moon in light mode and a sun in dark mode. */
export function ThemeToggleButton() {
  const { isDark, toggleScheme } = useTheme();
  return (
    <IconButton
      icon={isDark ? 'sunny-outline' : 'moon-outline'}
      label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onPress={toggleScheme}
    />
  );
}
