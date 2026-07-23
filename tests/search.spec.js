import { test, expect } from '@playwright/test';

test('valid search term navigates to results page', async ({ page }) => {
  await page.goto('/');
  await page.fill('#search', 'hello world_123');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL(/results\.html\?term=/);
  await expect(page.locator('#result')).toHaveText('Showing results for: hello world_123');

  await page.click('#homeButton');
  await expect(page).toHaveURL(/\/$|index\.html/);
});

test('script injection attempt clears input and stays on homepage', async ({ page }) => {
  await page.goto('/');
  await page.fill('#search', '<script>alert(1)</script>');
  await page.click('button[type="submit"]');

  await expect(page.locator('#message')).toHaveText('Invalid search term.');
  await expect(page.locator('#search')).toHaveValue('');
  await expect(page).not.toHaveURL(/results\.html/);
});

test('results page rejects a hand-crafted malicious query string', async ({ page }) => {
  await page.goto('/results.html?term=' + encodeURIComponent('<script>alert(1)</script>'));
  await expect(page).toHaveURL(/index\.html|\/$/);
});

test('backend rejects a payload the frontend never sends', async ({ request }) => {
  const response = await request.post('/api/search', {
    data: { search: "' OR 1=1 --" },
  });
  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body.message).toBe('Invalid search term.');
});
