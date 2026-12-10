import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { normalizeApiError } from './errors';

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.test/api/v1');
});
afterEach(() => vi.unstubAllEnvs());

test('uses the configured base URL and lets a single request override the default timeout', async () => {
  const { apiClient } = await import('./client');
  const adapter = vi.fn().mockResolvedValue({ data: { ok: true } });

  await expect(apiClient.get('resource', { adapter, timeout: 90_000 })).resolves.toMatchObject({
    data: { ok: true },
  });
  await apiClient.get('resource', { adapter });

  expect(adapter).toHaveBeenNthCalledWith(
    1,
    expect.objectContaining({ baseURL: 'https://api.example.test/api/v1', timeout: 90_000 }),
  );
  expect(adapter).toHaveBeenNthCalledWith(2, expect.objectContaining({ timeout: 30_000 }));
});

test('rejects an already canceled request before it reaches the transport', async () => {
  const { apiClient } = await import('./client');
  const adapter = vi.fn();
  const signal = AbortSignal.abort();

  const error: unknown = await apiClient
    .get('resource', { adapter, signal })
    .catch((error: unknown) => error);
  expect(normalizeApiError(error)).toEqual({ kind: 'cancelled' });
  expect(adapter).not.toHaveBeenCalled();
});
