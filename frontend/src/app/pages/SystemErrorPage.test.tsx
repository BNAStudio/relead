import { screen } from '@testing-library/react';
import { createMemoryRouter, data } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { expect, onTestFinished, test } from 'vitest';

import { paths } from '@/config/paths';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';
import { SystemErrorPage } from './SystemErrorPage';

test('presents a safe route error and lets the user return home', async () => {
  const router = createMemoryRouter(
    [
      { path: paths.home, Component: HomePage },
      {
        path: '/failed',
        loader: () => {
          throw data({ message: 'private route error details' }, { status: 403 });
        },
        ErrorBoundary: SystemErrorPage,
      },
    ],
    { initialEntries: ['/failed'] },
  );
  onTestFinished(() => router.dispose());
  const { user } = renderWithProviders(<RouterProvider router={router} />);

  const heading = await screen.findByRole('heading', { name: 'Something went wrong' });
  expect(heading).toHaveFocus();
  expect(heading).toHaveAccessibleDescription(
    'You do not have permission to access this resource.',
  );
  expect(screen.queryByText('private route error details')).not.toBeInTheDocument();

  await user.click(screen.getByRole('link', { name: 'Return home' }));
  expect(await screen.findByRole('heading', { name: 'Welcome to ReLead' })).toBeVisible();
});
