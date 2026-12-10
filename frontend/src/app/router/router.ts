import { createBrowserRouter, Outlet } from 'react-router';

import { SystemErrorPage } from '@/app/pages/SystemErrorPage';
import { paths } from '@/config/paths';

export const router = createBrowserRouter([
  {
    path: paths.home,
    Component: Outlet,
    ErrorBoundary: SystemErrorPage,
    children: [
      {
        index: true,
        lazy: { Component: async () => (await import('@/app/pages/HomePage')).HomePage },
      },
      {
        path: paths.notFound,
        lazy: { Component: async () => (await import('@/app/pages/NotFoundPage')).NotFoundPage },
      },
    ],
  },
]);
