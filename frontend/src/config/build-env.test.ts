// @vitest-environment node

import { build } from 'vite';
import { afterEach, expect, test, vi } from 'vitest';

afterEach(() => vi.unstubAllEnvs());

function buildFrontend() {
  return build({ envDir: false, logLevel: 'silent', build: { write: false } });
}

test('builds with a valid API URL', async () => {
  vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.test/api/v1');

  await expect(buildFrontend()).resolves.toBeDefined();
});

test.each([
  [undefined, 'VITE_API_BASE_URL is required'],
  ['https:///api.example.test', 'VITE_API_BASE_URL must be an absolute HTTP(S) URL'],
])('rejects a production build with API URL %j', async (value, message) => {
  vi.stubEnv('VITE_API_BASE_URL', value);

  await expect(buildFrontend()).rejects.toThrow(message);
});
