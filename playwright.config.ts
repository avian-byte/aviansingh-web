import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45_000,
  retries: 0,
  workers: 3,
  reporter: [['list']],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3100',
    launchOptions: { executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome' },
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  // Serves the build from `npm run build:e2e` (.next-e2e) with the email stub and CRM outbox: nothing leaves the machine.
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'NEXT_DIST_DIR=.next-e2e EMAIL_ADAPTER=stub CRM_ADAPTER=fixture npx next start -p 3100', url: 'http://localhost:3100', reuseExistingServer: false, timeout: 60_000 },
});
