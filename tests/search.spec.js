import { test, expect } from '@playwright/test';

test('valid search term returns results', async ({ page }) => {
  await page.goto('/');
  await page.fill('#search', 'hello world_123');
  await page.click('button[type="submit"]');
  await expect(page.locator('#message')).toHaveText('Showing results for: hello world_123');
});

test('script injection attempt is rejected', async ({ page }) => {
  await page.goto('/');
  await page.fill('#search', '<script>alert(1)</script>');
  await page.click('button[type="submit"]');
  await expect(page.locator('#message')).toHaveText('Invalid search term.');
});

test('backend rejects a payload the frontend never sends', async ({ request }) => {
  const response = await request.post('/api/search', {
    data: { search: "' OR 1=1 --" },
  });
  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body.message).toBe('Invalid search term.');
});
