import type { PaletteOptions } from '@mui/material/styles';

export const brandColors = {
  navy: '#071D49',
  teal: '#00C9A7',
  background: '#F8FAFC',
} as const;

export const lightPalette = {
  primary: { main: brandColors.navy, dark: '#051536', contrastText: '#FFFFFF' },
  secondary: { main: brandColors.teal, dark: '#006B5B', contrastText: brandColors.navy },
  background: { default: brandColors.background, paper: '#FFFFFF' },
  text: { primary: brandColors.navy, secondary: '#475569' },
  divider: '#718096',
  success: { main: '#166534', contrastText: '#FFFFFF' },
  info: { main: '#075985', contrastText: '#FFFFFF' },
  warning: { main: '#92400E', contrastText: '#FFFFFF' },
  error: { main: '#B42318', contrastText: '#FFFFFF' },
  contrastThreshold: 4.5,
} satisfies PaletteOptions;

export const spacing = 8;
export const borderRadius = 8;
export const breakpoints = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } as const;
