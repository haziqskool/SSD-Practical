import { test, expect } from '@playwright/test';

test('homepage loads over HTTPS with self-signed cert', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Secure Search');
  await expect(page.locator('h1')).toContainText('Secure Search Portal');
});
