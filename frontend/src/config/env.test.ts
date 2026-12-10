import { afterEach, beforeEach, expect, test, vi } from 'vitest';

beforeEach(() => vi.resetModules());
afterEach(() => vi.unstubAllEnvs());

test.each([
  ['http://localhost:8000/api/v1', 'http://localhost:8000/api/v1'],
  ['  https://api.example.test/api/v1/  ', 'https://api.example.test/api/v1/'],
])('accepts a valid API base URL %j', async (value, expected) => {
  vi.stubEnv('VITE_API_BASE_URL', value);

  const { env } = await import('./env');
  expect(env.apiBaseUrl).toBe(expected);
});

test.each([undefined, '', '  '])('rejects missing or blank configuration (%j)', async (value) => {
  vi.stubEnv('VITE_API_BASE_URL', value);

  await expect(import('./env')).rejects.toThrow('VITE_API_BASE_URL is required');
});

test.each([
  '/api/v1',
  'ftp://api.example.test/api',
  'https://',
  'https:///api.example.test',
  'https://api.example.test\\api',
  'https://api.example.test/api v1',
  'https://user:password@api.example.test',
  'https://api.example.test/api?',
  'https://api.example.test/api#section',
])('rejects invalid API base URL %j', async (value) => {
  vi.stubEnv('VITE_API_BASE_URL', value);

  await expect(import('./env')).rejects.toThrow(
    'VITE_API_BASE_URL must be an absolute HTTP(S) URL',
  );
});
