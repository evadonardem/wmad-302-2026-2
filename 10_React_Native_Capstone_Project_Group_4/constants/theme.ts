/**
 * Themes - "Aurora Dawn" (light) and "Cosmic Aurora" (dark)
 * Every color in the app comes from here. Screens read them with useColors().
 */
import { MD3DarkTheme, MD3LightTheme, MD3Theme } from 'react-native-paper';

export type ThemeMode = 'light' | 'dark';
type Trio = readonly [string, string, string];

export interface AppColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  textFaint: string;
  primary: string;
  primarySoft: string;
  primaryBorder: string;
  onPrimary: string;
  secondary: string;
  accent: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  star: string;
  shadow: string;
  overlay: string;
  /** Header / glow gradient */
  gradient: Trio;
  /** Full-screen soft background gradient (login, register) */
  backdrop: Trio;
}

export const palettes: Record<ThemeMode, AppColors> = {
  // Soft pearl, lavender and mint: a calm northern-lights morning
  light: {
    background: '#F6F3FF',
    surface: '#FFFFFF',
    surfaceAlt: '#EFEAFE',
    border: '#E2DAFA',
    text: '#241B4B',
    textMuted: '#6B6490',
    textFaint: '#9A94B8',
    primary: '#7C3AED',
    primarySoft: '#EDE5FF',
    primaryBorder: '#D4C4FA',
    onPrimary: '#FFFFFF',
    secondary: '#DB2777',
    accent: '#0D9488',
    success: '#059669',
    successSoft: '#DCFAEC',
    warning: '#D97706',
    warningSoft: '#FFF1DC',
    danger: '#E11D48',
    dangerSoft: '#FFE4EA',
    star: '#F59E0B',
    shadow: '#5B21B6',
    overlay: 'rgba(246, 243, 255, 0.85)',
    gradient: ['#8B5CF6', '#6366F1', '#22D3EE'],
    backdrop: ['#F3EEFF', '#E8F3FF', '#E3FBF3'],
  },
  // Deep space with violet, teal and pink aurora light
  dark: {
    background: '#070B1F',
    surface: '#10163A',
    surfaceAlt: '#1A2150',
    border: '#2A3375',
    text: '#EEF1FF',
    textMuted: '#A9B4E6',
    textFaint: '#7783B8',
    primary: '#8E75FF',
    primarySoft: '#221B52',
    primaryBorder: '#3D3496',
    onPrimary: '#FFFFFF',
    secondary: '#F472B6',
    accent: '#2DD4BF',
    success: '#34D399',
    successSoft: '#0E3A2E',
    warning: '#FBBF24',
    warningSoft: '#3A2E0F',
    danger: '#FF6B8A',
    dangerSoft: '#40182A',
    star: '#FBBF24',
    shadow: '#000000',
    overlay: 'rgba(7, 11, 31, 0.85)',
    gradient: ['#6D28D9', '#4F46E5', '#0891B2'],
    backdrop: ['#070B1F', '#14105A', '#0A2D45'],
  },
};

function buildPaperTheme(base: MD3Theme, c: AppColors, dark: boolean): MD3Theme {
  return {
    ...base,
    dark,
    roundness: 12,
    colors: {
      ...base.colors,
      primary: c.primary,
      onPrimary: c.onPrimary,
      primaryContainer: c.primarySoft,
      onPrimaryContainer: c.text,
      secondary: c.secondary,
      secondaryContainer: c.primarySoft,
      onSecondaryContainer: c.text,
      tertiary: c.accent,
      tertiaryContainer: c.successSoft,
      background: c.background,
      surface: c.surface,
      surfaceVariant: c.surfaceAlt,
      onSurface: c.text,
      onSurfaceVariant: c.textMuted,
      onBackground: c.text,
      outline: c.border,
      outlineVariant: c.border,
      error: c.danger,
      errorContainer: c.dangerSoft,
      elevation: {
        level0: 'transparent',
        level1: c.surface,
        level2: c.surface,
        level3: c.surfaceAlt,
        level4: c.surfaceAlt,
        level5: c.surfaceAlt,
      },
    },
  };
}

export const lightTheme = buildPaperTheme(MD3LightTheme, palettes.light, false);
export const darkTheme = buildPaperTheme(MD3DarkTheme, palettes.dark, true);

/** Kept for older imports */
export const theme = lightTheme;
