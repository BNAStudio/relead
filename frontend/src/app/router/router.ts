import { createElement } from 'react';
import { createBrowserRouter, Outlet } from 'react-router';

import { SystemErrorPage } from '@/app/pages/SystemErrorPage';
import { workspaceRouteMetadata } from '@/config/navigation';
import { paths } from '@/config/paths';
import { PublicLayout } from '@/layouts/public/PublicLayout';

export const router = createBrowserRouter([
  {
    path: paths.home,
    Component: Outlet,
    hydrateFallbackElement: createElement('p', { role: 'status' }, 'Loading ReLead…'),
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
      // Keep Vite's compile-time flag here so production omits the preview chunks.
      ...(import.meta.env.DEV
        ? [
            {
              path: paths.devWorkspace,
              handle: workspaceRouteMetadata.workspace,
              lazy: { Component: async () => (await import('@/layouts/app/AppLayout')).AppLayout },
              children: [
                {
                  index: true as const,
                  handle: workspaceRouteMetadata.overview,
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
