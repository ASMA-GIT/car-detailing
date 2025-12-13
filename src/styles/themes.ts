import { colors } from '../constants/colors';

export const lightTheme = {
  colors: {
    primary: colors.primary,
    background: colors.background,
    surface: colors.surface,
    text: colors.text,
    textSecondary: colors.textSecondary,
  },
};

export const darkTheme = {
  colors: {
    primary: colors.primary,
    background: '#000000',
    surface: '#1C1C1E',
    text: '#FFFFFF',
    textSecondary: '#8E8E93',
  },
};

export type Theme = typeof lightTheme;

