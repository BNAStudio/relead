import { matchRoutes } from 'react-router';
import { afterEach, beforeEach, expect, onTestFinished, test, vi } from 'vitest';

import { paths } from '@/config/paths';

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.test');
});
afterEach(() => vi.unstubAllEnvs());

test.each([true, false])('resolves workspace navigation with DEV=%s', async (development) => {
  vi.stubEnv('DEV', development);
  const { router } = await import('./router');
  onTestFinished(() => router.dispose());

  const { mainNavigation } = await import('@/config/navigation');
  const overview = mainNavigation.find(({ id }) => id === 'overview');
  expect(overview).toBeDefined();
  const match = matchRoutes(router.routes, paths.devWorkspace)?.at(-1);
  if (development) {
    expect(overview?.to).toBe(paths.devWorkspace);
    expect(match?.route).toMatchObject({ index: true, handle: { title: 'Overview' } });
  } else {
    expect(overview?.to).toBeUndefined();
    expect(match?.route.path).toBe(paths.notFound);
  }

  expect(matchRoutes(router.routes, paths.home)?.at(-1)?.route.index).toBe(true);
  expect(matchRoutes(router.routes, '/unknown/path')?.at(-1)?.route.path).toBe(paths.notFound);
});
