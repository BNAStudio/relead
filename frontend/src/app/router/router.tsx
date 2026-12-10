import { createBrowserRouter, Outlet } from 'react-router';
import { SystemErrorPage } from '@/app/pages/SystemErrorPage';
import { paths } from '@/app/router/paths';

export const router = createBrowserRouter([
  {
    path: paths.home,
    Component: Outlet,
    ErrorBoundary: SystemErrorPage,
    children: [
      {
        index: true,
        lazy: { Component: async () => (await import('@/app/pages/HomePage')).default },
      },
      {
        path: paths.notFound,
        lazy: { Component: async () => (await import('@/app/pages/NotFoundPage')).default },
      },
    ],
  },
]);
