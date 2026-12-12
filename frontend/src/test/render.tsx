import type { PropsWithChildren, ReactElement } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { onTestFinished } from 'vitest';

import { theme } from '@/shared/theme/theme';

export function renderWithProviders(
  ui: ReactElement,
  { initialPath }: { initialPath?: string } = {},
) {
  const user = userEvent.setup();
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  onTestFinished(() => queryClient.clear());

  function TestProviders({ children }: PropsWithChildren) {
    return (
      <ThemeProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          {initialPath === undefined ? (
            children
          ) : (
            <MemoryRouter initialEntries={[initialPath]}>{children}</MemoryRouter>
          )}
        </QueryClientProvider>
      </ThemeProvider>
    );
  }

  return { user, ...render(ui, { wrapper: TestProviders }) };
}
