import { screen, waitFor, within } from '@testing-library/react';
import { RouterProvider } from 'react-router/dom';
import { afterEach, beforeEach, expect, onTestFinished, test, vi } from 'vitest';

import { paths } from '@/config/paths';
import { renderWithProviders } from '@/test/render';

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.test');
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

async function renderRoute(path: string, { development = true, width = 1200 } = {}) {
  vi.stubEnv('DEV', development);
  vi.stubGlobal('matchMedia', (media: string) => {
    const minWidth = media.match(/min-width:\s*([\d.]+)px/);
    const maxWidth = media.match(/max-width:\s*([\d.]+)px/);
    return {
      media,
      matches:
        media === '(prefers-reduced-motion: reduce)' ||
        (minWidth !== null && width >= Number(minWidth[1])) ||
        (maxWidth !== null && width <= Number(maxWidth[1])),
      addEventListener() {},
      removeEventListener() {},
    };
  });

  const { href } = window.location;
  const historyState = window.history.state;
  window.history.replaceState(null, '', path);
  onTestFinished(() => window.history.replaceState(historyState, '', href));
  const { router } = await import('./router');
  onTestFinished(() => router.dispose());
  return renderWithProviders(<RouterProvider router={router} />);
}

test('renders the nested workspace page and keeps navigation usable when the sidebar collapses', async () => {
  const { user } = await renderRoute(paths.devWorkspace);
  await screen.findByRole('heading', { name: 'Overview', level: 1 });

  const main = screen.getByRole('main', { name: 'Main content' });
  expect(within(main).getByRole('heading', { name: 'Overview' })).toBeVisible();
  expect(within(main).getByRole('region', { name: 'Workspace features are coming' })).toBeVisible();

  const breadcrumbs = within(screen.getByRole('banner')).getByRole('navigation', {
    name: 'Breadcrumb',
  });
  expect(within(breadcrumbs).getByText('Workspace')).toBeVisible();
  expect(within(breadcrumbs).getByText('Overview')).toHaveAttribute('aria-current', 'page');

  const navigation = within(screen.getByRole('navigation', { name: 'Workspace' }));
  expect(navigation.getByRole('link', { name: 'Overview' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  const leads = navigation.getByRole('link', { name: 'Leads, coming soon' });
  expect(leads).toHaveAttribute('aria-disabled', 'true');
  expect(leads).not.toHaveAttribute('href');
  await user.click(leads);
  expect(window.location.pathname).toBe(paths.devWorkspace);

  await user.click(screen.getByRole('button', { name: 'Collapse sidebar', expanded: true }));
  expect(screen.getByRole('button', { name: 'Expand sidebar', expanded: false })).toHaveFocus();
  expect(navigation.getByRole('link', { name: 'Overview' })).toHaveAttribute(
    'aria-current',
    'page',
  );

  await user.keyboard('{Enter}');
  expect(screen.getByRole('button', { name: 'Collapse sidebar', expanded: true })).toHaveFocus();
});

test('opens mobile navigation, restores focus on Escape, and closes after selecting Overview', async () => {
  const { user } = await renderRoute(paths.devWorkspace, { width: 375 });
  await screen.findByRole('heading', { name: 'Overview', level: 1 });

  const breadcrumbs = screen.getByRole('navigation', { name: 'Breadcrumb' });
  expect(within(breadcrumbs).getByText('Overview')).toHaveAttribute('aria-current', 'page');
  expect(within(breadcrumbs).queryByText('Workspace')).not.toBeInTheDocument();

  const toggle = screen.getByRole('button', { name: 'Open navigation', expanded: false });
  await user.click(toggle);
  let drawer = await screen.findByRole('dialog', { name: 'Workspace navigation' });
  expect(within(drawer).getByRole('button', { name: 'Close navigation' })).toBeVisible();
  await user.tab();
  expect(drawer.contains(document.activeElement)).toBe(true);

  await user.keyboard('{Escape}');
  await waitFor(() => expect(drawer).not.toBeInTheDocument());
  expect(toggle).toHaveFocus();

  await user.keyboard('{Enter}');
  drawer = await screen.findByRole('dialog', { name: 'Workspace navigation' });
  await user.click(within(drawer).getByRole('link', { name: 'Overview' }));
  await waitFor(() => expect(drawer).not.toBeInTheDocument());
  expect(toggle).toHaveFocus();
  expect(screen.getByRole('heading', { name: 'Overview', level: 1 })).toBeVisible();
});

test.each([paths.devWorkspace, '/workspace', '/shared/example'])(
  'shows a recoverable 404 for %s in production routing',
  async (path) => {
    const { user } = await renderRoute(path, { development: false });
    const heading = await screen.findByRole('heading', { name: 'Page not found' });
    expect(heading).toHaveFocus();
    expect(screen.queryByRole('navigation', { name: 'Workspace' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Return home' }));
    expect(await screen.findByRole('heading', { name: 'Welcome to ReLead' })).toBeVisible();
    expect(window.location.pathname).toBe(paths.home);
  },
);
