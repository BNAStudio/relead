import { RouterProvider } from 'react-router/dom';

import { router } from '@/app/router/router';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';

export function AppProviders() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}
