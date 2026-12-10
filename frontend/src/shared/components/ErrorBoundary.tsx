import { Component, type ReactNode } from 'react';
import Button from '@mui/material/Button';
import { ThemeProvider } from '@mui/material/styles';

import { theme } from '@/shared/theme/theme';

import { ErrorState } from './ErrorState';

export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <ThemeProvider theme={theme}>
        <ErrorState
          message="Reload the page to try again."
          action={
            <Button type="button" variant="outlined" onClick={() => window.location.reload()}>
              Reload page
            </Button>
          }
        />
      </ThemeProvider>
    );
  }
}
