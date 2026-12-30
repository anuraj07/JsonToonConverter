import { createTheme, type PaletteMode, type Theme } from '@mui/material/styles';

export interface WorkbenchTokens {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  background: string;
  onBackground: string;
  surface: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurface: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  success: string;
  onSuccess: string;
  successContainer: string;
  onSuccessContainer: string;
}

export const amberWorkbenchTokens: Record<PaletteMode, WorkbenchTokens> = {
  light: {
    primary: '#903F00',
    onPrimary: '#FFFFFF',
    primaryContainer: '#B45309',
    onPrimaryContainer: '#FFF1EB',
    secondary: '#006A61',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#86F2E4',
    onSecondaryContainer: '#006F66',
    tertiary: '#005998',
    onTertiary: '#FFFFFF',
    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#93000A',
    background: '#FFF8F5',
    onBackground: '#1F1B17',
    surface: '#FFF8F5',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#FCF2EB',
    surfaceContainer: '#F6ECE6',
    surfaceContainerHigh: '#F0E6E0',
    surfaceContainerHighest: '#EAE1DA',
    onSurface: '#1F1B17',
    onSurfaceVariant: '#564338',
    outline: '#897267',
    outlineVariant: '#DDC1B3',
    success: '#006A61',
    onSuccess: '#FFFFFF',
    successContainer: '#73F8E7',
    onSuccessContainer: '#00201D',
  },
  dark: {
    primary: '#FFB68E',
    onPrimary: '#532200',
    primaryContainer: '#B45309',
    onPrimaryContainer: '#FFF1EB',
    secondary: '#6BD8CB',
    onSecondary: '#003732',
    secondaryContainer: '#29A195',
    onSecondaryContainer: '#001D1A',
    tertiary: '#9FCAFF',
    onTertiary: '#003259',
    error: '#FFB4AB',
    onError: '#690005',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',
    background: '#17130F',
    onBackground: '#EAE1DA',
    surface: '#17130F',
    surfaceContainerLowest: '#110D0A',
    surfaceContainerLow: '#1F1B17',
    surfaceContainer: '#231F1B',
    surfaceContainerHigh: '#2E2925',
    surfaceContainerHighest: '#393430',
    onSurface: '#EAE1DA',
    onSurfaceVariant: '#DDC1B3',
    outline: '#A48C7F',
    outlineVariant: '#564338',
    success: '#52DBCB',
    onSuccess: '#003732',
    successContainer: '#005049',
    onSuccessContainer: '#73F8E7',
  },
};

export const FONT_DISPLAY = '"Space Grotesk", "Geist", system-ui, sans-serif';
export const FONT_BODY = '"Geist", system-ui, -apple-system, sans-serif';
export const FONT_MONO = '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

declare module '@mui/material/styles' {
  interface Theme {
    workbench: WorkbenchTokens;
  }
  interface ThemeOptions {
    workbench?: WorkbenchTokens;
  }
}

export function getWorkbenchTokens(theme: Theme): WorkbenchTokens {
  return theme.workbench ?? amberWorkbenchTokens[theme.palette.mode === 'light' ? 'light' : 'dark'];
}

export function createAmberWorkbenchTheme(mode: PaletteMode): Theme {
  const tokens = amberWorkbenchTokens[mode];

  return createTheme({
    workbench: tokens,
    palette: {
      mode,
      primary: {
        main: tokens.primary,
        contrastText: tokens.onPrimary,
      },
      secondary: {
        main: tokens.secondary,
        contrastText: tokens.onSecondary,
      },
      error: {
        main: tokens.error,
        contrastText: tokens.onError,
      },
      success: {
        main: tokens.success,
        contrastText: tokens.onSuccess,
      },
      background: {
        default: tokens.background,
        paper: tokens.surfaceContainerLow,
      },
      text: {
        primary: tokens.onSurface,
        secondary: tokens.onSurfaceVariant,
      },
      divider: tokens.outlineVariant,
    },
    shape: {
      borderRadius: 6,
    },
    typography: {
      fontFamily: FONT_BODY,
      h1: {
        fontFamily: FONT_DISPLAY,
        fontWeight: 700,
        letterSpacing: '-0.75px',
        lineHeight: 1.14,
      },
      h2: {
        fontFamily: FONT_DISPLAY,
        fontWeight: 600,
        letterSpacing: '-0.4px',
        lineHeight: 1.25,
      },
      h3: {
        fontFamily: FONT_DISPLAY,
        fontWeight: 600,
        letterSpacing: '-0.15px',
        lineHeight: 1.35,
      },
      h6: {
        fontFamily: FONT_DISPLAY,
        fontWeight: 600,
        letterSpacing: '-0.15px',
      },
      button: {
        fontFamily: FONT_BODY,
        fontWeight: 500,
        textTransform: 'none',
        letterSpacing: '0.1px',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: tokens.surface,
            color: tokens.onSurface,
            colorScheme: mode,
            '& ::selection': {
              backgroundColor: tokens.primaryContainer,
              color: tokens.onPrimaryContainer,
            },
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 6,
            transition: 'background-color 120ms ease-out, border-color 120ms ease-out, color 120ms ease-out, opacity 120ms ease-out',
            '&:focus-visible': {
              outline: `2px solid ${tokens.primary}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            transition: 'background-color 120ms ease-out, border-color 120ms ease-out, color 120ms ease-out',
            '&:focus-visible': {
              outline: `2px solid ${tokens.primary}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });
}
