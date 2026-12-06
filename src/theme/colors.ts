// Color palette for the light theme.
export const colors = {
  primary: '#0F7C7C',
  primaryPressed: '#0B6262',
  primarySoft: '#E6F2F1',
  onPrimary: '#FFFFFF',
  /** Secondary text on a primary background (e.g. "Current balance" label). */
  onPrimaryMuted: 'rgba(255, 255, 255, 0.85)',

  background: '#F3F6F9',
  surface: '#FFFFFF',
  border: '#DCE3EA',
  overlay: 'rgba(15, 23, 42, 0.35)',

  textPrimary: '#1B2A41',
  textSecondary: '#5B6B7F',
  textMuted: '#8A97A8',
  placeholder: '#9AA6B5',

  income: '#1E7A4A',
  expense: '#B83A48',

  danger: '#B83A48',
  dangerPressed: '#992F3B',
  dangerSoft: '#FBECEE',
  onDanger: '#FFFFFF',
} as const;

export type ColorName = keyof typeof colors;
