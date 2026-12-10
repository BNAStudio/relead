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

export const workspaceColors = {
  border: '#E2E8F0',
  sidebarText: '#AEBED9',
  sidebarDivider: 'rgba(255, 255, 255, 0.12)',
  sidebarHover: 'rgba(255, 255, 255, 0.07)',
  sidebarSelected: 'rgba(255, 255, 255, 0.12)',
  accentTint: '#E3F8F3',
} as const;

export const workspaceLayout = {
  sidebarWidth: 248,
  compactSidebarWidth: 72,
  drawerMaxWidth: '85vw',
  headerHeight: 64,
  navigationHeight: 44,
  sidebarPadding: 12,
  activeIndicatorWidth: 3,
  panelRadius: 12,
  gutter: { xs: 2, sm: 3, lg: 4 },
  tabletBreakpoint: 'sm',
  desktopBreakpoint: 'md',
} as const;

export const layout = {
  headerHeight: { xs: 56, md: 64 },
  gutter: { xs: 2, sm: 3, lg: 4 },
  brandMarkSize: 24,
  welcomeMarkSize: { xs: 72, md: 112, lg: 144 },
} as const;
