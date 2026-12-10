import { AxiosError, CanceledError } from 'axios';
import { screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, data } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { expect, onTestFinished, test } from 'vitest';

import { paths } from '@/config/paths';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';
import { SystemErrorPage } from './SystemErrorPage';

function renderRouteError(error: unknown) {
  const router = createMemoryRouter(
    [
      { path: paths.home, Component: HomePage },
      {
        path: '/failed',
        loader: () => {
          throw error;
        },
        ErrorBoundary: SystemErrorPage,
      },
    ],
    { initialEntries: ['/failed'] },
  );
  onTestFinished(() => router.dispose());
  return renderWithProviders(<RouterProvider router={router} />);
}

test('presents a safe route error and lets the user return home', async () => {
  const { user } = renderRouteError(
    data({ message: 'private route error details' }, { status: 403 }),
  );

  const heading = await screen.findByRole('heading', { name: 'Something went wrong' });
  await waitFor(() => expect(heading).toHaveFocus());
  expect(heading).toHaveAccessibleDescription(
    'You do not have permission to access this resource.',
  );
  expect(screen.queryByText('private route error details')).not.toBeInTheDocument();

  await user.click(screen.getByRole('link', { name: 'Return home' }));
  expect(await screen.findByRole('heading', { name: 'Welcome to ReLead' })).toBeVisible();
});

test('shows a service failure without rendering backend response details', async () => {
  renderRouteError(data({ message: 'internal upstream service details' }, { status: 503 }));

  const heading = await screen.findByRole('heading', { name: 'Something went wrong' });
  expect(heading).toHaveAccessibleDescription(
    'The service could not complete the request. Try again later.',
  );
  expect(screen.queryByText('internal upstream service details')).not.toBeInTheDocument();
});

test('distinguishes a timed-out request from an intentional cancellation', async () => {
  renderRouteError(new AxiosError('internal timeout detail', 'ETIMEDOUT'));

  const heading = await screen.findByRole('heading', { name: 'Something went wrong' });
  expect(heading).toHaveAccessibleDescription('The request took too long. Please try again.');
});

test('shows a neutral state for a request canceled before it finished', async () => {
  renderRouteError(new CanceledError());

  const heading = await screen.findByRole('heading', { name: 'Request canceled' });
  expect(heading).toHaveAccessibleDescription('The request was stopped before it finished.');
});
