import { createBrowserRouter, Outlet } from 'react-router';

import { SystemErrorPage } from '@/app/pages/SystemErrorPage';
import type { WorkspaceRouteMetadata } from '@/config/navigation';
import { paths } from '@/config/paths';
import { PublicLayout } from '@/layouts/public/PublicLayout';

export const router = createBrowserRouter([
  {
    path: paths.home,
    Component: Outlet,
    ErrorBoundary: SystemErrorPage,
    children: [
      {
        Component: PublicLayout,
        children: [
          {
            index: true,
            lazy: { Component: async () => (await import('@/app/pages/HomePage')).HomePage },
          },
        ],
      },
      ...(import.meta.env.DEV
        ? [
            {
              path: paths.devWorkspace,
              lazy: { Component: async () => (await import('@/layouts/app/AppLayout')).AppLayout },
              children: [
                {
                  index: true as const,
                  handle: { breadcrumb: 'Overview' } satisfies WorkspaceRouteMetadata,
                  lazy: {
                    Component: async () =>
                      (await import('@/features/workspace/OverviewPage')).OverviewPage,
                  },
                },
              ],
            },
          ]
        : []),
      {
        path: paths.notFound,
        lazy: { Component: async () => (await import('@/app/pages/NotFoundPage')).NotFoundPage },
      },
    ],
  },
]);
