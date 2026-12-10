import { createTheme, type Shadows } from '@mui/material/styles';

import { borderRadius, breakpoints, lightPalette, spacing } from './tokens';

const shadows: Shadows = [...createTheme().shadows];
shadows[1] = '0 1px 2px rgba(7, 29, 73, 0.10)';
shadows[2] = '0 2px 8px rgba(7, 29, 73, 0.12)';
shadows[3] = '0 4px 16px rgba(7, 29, 73, 0.14)';

export const theme = createTheme({
  cssVariables: true,
  motion: { reducedMotion: 'system' },
  colorSchemes: { light: { palette: lightPalette } },
  spacing,
  breakpoints: { values: breakpoints },
  shape: { borderRadius },
  shadows,
  typography: {
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.15 },
    h2: { fontSize: '2rem', fontWeight: 700, lineHeight: 1.2 },
    h3: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3 },
    body1: { fontSize: '1rem', lineHeight: 1.5 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        ':focus-visible, .MuiButtonBase-root.Mui-focusVisible': {
          outline: `2px solid ${(theme.vars ?? theme).palette.text.primary}`,
          outlineOffset: 2,
        },
        ':where(a[href])': { color: (theme.vars ?? theme).palette.primary.main },
      }),
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { color: 'secondary', variant: 'text' },
              style: { color: (theme.vars ?? theme).palette.secondary.dark },
            },
            {
              props: { color: 'secondary', variant: 'outlined' },
              style: {
                color: (theme.vars ?? theme).palette.secondary.dark,
                borderColor: (theme.vars ?? theme).palette.secondary.dark,
              },
            },
            {
              props: { color: 'secondary', variant: 'contained' },
              style: {
                '@media (hover: hover)': {
                  '&:hover:not(.Mui-disabled)': {
                    backgroundColor: (theme.vars ?? theme).palette.secondary.dark,
                    color: (theme.vars ?? theme).palette.background.paper,
                  },
                },
              },
            },
          ],
        }),
      },
    },
    MuiLink: {
      defaultProps: { underline: 'always' },
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { color: 'secondary' },
              style: { color: (theme.vars ?? theme).palette.secondary.dark },
            },
          ],
        }),
      },
    },
    MuiTextField: { defaultProps: { variant: 'outlined' } },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: ({ theme }) => ({
          borderColor: (theme.vars ?? theme).palette.divider,
        }),
      },
    },
  },
});
