import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { RouterProvider } from 'react-router/dom';

import { router } from '@/app/router/router';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { theme } from '@/shared/theme/theme';

export function AppProviders() {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <RouterProvider router={router} />
      </ThemeProvider>
    </ErrorBoundary>
  );
}
