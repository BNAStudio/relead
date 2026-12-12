import { afterEach, expect, test, vi } from 'vitest';

import { getApiBaseUrl } from './env';

afterEach(() => vi.unstubAllEnvs());

test.each([
  ['http://localhost:8000/api/v1', 'http://localhost:8000/api/v1'],
  ['  https://api.example.test/api/v1/  ', 'https://api.example.test/api/v1/'],
])('accepts a valid API base URL %j', (value, expected) => {
  vi.stubEnv('VITE_API_BASE_URL', value);

  expect(getApiBaseUrl()).toBe(expected);
});

test.each([undefined, '', '  '])('rejects missing or blank configuration (%j)', (value) => {
  vi.stubEnv('VITE_API_BASE_URL', value);

  expect(getApiBaseUrl).toThrow('VITE_API_BASE_URL is required');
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
])('rejects invalid API base URL %j', (value) => {
  vi.stubEnv('VITE_API_BASE_URL', value);

  expect(getApiBaseUrl).toThrow('VITE_API_BASE_URL must be an absolute HTTP(S) URL');
});
