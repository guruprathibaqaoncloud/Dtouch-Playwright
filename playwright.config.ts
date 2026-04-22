import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 300000,

  expect: {
    timeout: 100000,
  },

  use: {
    baseURL: 'https://www.advantageonlineshopping.com/#/',
    actionTimeout: 100000,
    navigationTimeout: 100000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  reporter: [
    ['list'],
    ['allure-playwright'],
    ['html', { outputFolder: 'playwright-report', open: 'always' }]  ],

  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

});