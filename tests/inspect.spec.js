const { test, expect } = require('@playwright/test');

test('inspect product cards structure', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Fill in login credentials
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  
  // Click sign in button
  await page.locator('#signInBtn').click();
  
  // Wait for the product page to load
  await page.waitForURL('**/angularpractice/**', { timeout: 10000 });
  await page.waitForSelector('.card', { timeout: 10000 });
  
  // Take screenshot
  await page.screenshot({ path: 'test-results/inspect-cards.png' });
  
  // Get first card HTML
  const firstCard = page.locator('.card').first();
  const html = await firstCard.innerHTML();
  console.log('First card HTML:');
  console.log(html);
});
