import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.js',
  timeout: 90000,
  use: {
    headless: true,
    baseURL: 'https://a11y-audits.com',
    screenshot: 'on',
    viewport: { width: 1280, height: 720 },
  },
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],
});