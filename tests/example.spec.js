const { test, expect } = require('@playwright/test');

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  const title = await page.title();
  expect(title).toBeTruthy();
});

test('has title', async ({ page }) => {
  await page.goto('https://example.com');
  
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Example/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://example.com');
  
  // Click the get started link.
  // await page.getByRole('link', { name: /get started/i }).click();
  
  // Expects page URL to contain intro.
  // await expect(page).toHaveURL(/.*intro/);
});
