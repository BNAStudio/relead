import { createBrowserRouter } from 'react-router';
import { RootLayout } from '@/app/pages/RootLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        lazy: async () => {
          const { default: Component } = await import('@/app/pages/HomePage');
          return { Component };
        },
      },
      {
        path: '*',
        lazy: async () => {
          const { default: Component } = await import('@/app/pages/NotFoundPage');
          return { Component };
        },
      },
    ],
  },
]);
