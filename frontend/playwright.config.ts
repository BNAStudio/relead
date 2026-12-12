import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4174';
const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  forbidOnly: ci,
  retries: ci ? 2 : 0,
  ...(ci ? { workers: 1 } : {}),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chromium' } }],
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4174 --strictPort --bypass-lock',
    url: baseURL,
    reuseExistingServer: false,
    env: {
      NODE_ENV: 'development',
      VITE_API_BASE_URL: process.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
    },
  },
});
