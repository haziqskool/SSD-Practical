import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    ignoreHTTPSErrors: true,
    baseURL: 'https://localhost:8443',
  },
});
