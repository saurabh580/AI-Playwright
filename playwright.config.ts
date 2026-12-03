import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  // PROD FIX 1: Retries — 1 locally (catch flake), 2 in CI
  retries: process.env.CI ? 2 : 1,

  // PROD FIX 2: Workers — explicit, not undefined
  // Local: 2 (your laptop), CI: 4 (Jenkins/GitHub runner)
  workers: process.env.CI ? 4 : 2,

  timeout: 60 * 1000,
  expect: { timeout: 10000 },
  outputDir: 'test-results/',

  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ['list']
  ],

  use: {
    // Primary app: SauceDemo — single source of truth
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    headless: process.env.HEADLESS !== 'false',
    ignoreHTTPSErrors: true,
    viewport: { width: 1920, height: 1080 },
    actionTimeout: 15000,
    navigationTimeout: 30000,

    // PROD FIX 3: Lighter, faster failure artifacts
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry', // was 'retain-on-failure' — too heavy

    launchOptions: { slowMo: process.env.CI ? 0 : 100 },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment when you want cross-browser proof for Directors:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});