import { fileURLToPath, URL } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

import { validateApiBaseUrl } from './src/config/validate-api-base-url.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'relead-validate-build-env',
      apply: 'build',
      configResolved({ env }) {
        validateApiBaseUrl(env.VITE_API_BASE_URL);
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      enabled: process.env.CI === 'true',
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.d.ts',
        'src/**/*.test.{ts,tsx}',
        'src/test/**',
        'src/**/generated/**',
        'src/**/*.{generated,config}.{ts,tsx}',
        'src/config/paths.ts',
        'src/shared/theme/{theme,tokens}.ts',
        'src/main.tsx',
      ],
      reporter: ['text', 'html'],
    },
  },
});
