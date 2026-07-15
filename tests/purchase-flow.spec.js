const { test, expect } = require('@playwright/test');

test.describe('E-commerce Login and Purchase Flow', () => {
  test('should login, select iPhone X, add to cart, and verify purchase', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Verify page loaded
    await expect(page).toHaveTitle(/LoginPage Practise/);
    
    // Fill in login credentials
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');
    
    // Click sign in button
    await page.locator('#signInBtn').click();
    
    // Wait for the product page to load
    await page.waitForURL('**/angularpractice/**', { timeout: 10000 });
    await page.waitForSelector('.card', { timeout: 10000 });
    
    // Take screenshot of products page
    await page.screenshot({ path: 'test-results/products-page.png' });
    
    // Debug: Print all product titles
    const allProducts = page.locator('.card-title');
    const productCount = await allProducts.count();
    console.log(`Found ${productCount} products`);
    
    for (let i = 0; i < productCount; i++) {
      const title = await allProducts.nth(i).textContent();
      console.log(`Product ${i}: ${title}`);
    }
    
    // Find iphone X product card and add to cart
    const productCards = page.locator('.card');
    let iphoneXFound = false;
    
    for (let i = 0; i < await productCards.count(); i++) {
      const card = productCards.nth(i);
      const titleText = await card.locator('.card-title').textContent();
      const cleanTitle = titleText ? titleText.trim().toLowerCase() : '';
      console.log(`Checking card ${i}: "${cleanTitle}"`);
      
      if (cleanTitle.includes('iphone x')) {
        // Click Add button for iPhone X
        await card.locator('text=Add').click();
        iphoneXFound = true;
        console.log(`Found iPhone X product, clicked Add to Cart`);
        break;
      }
    }
    
    if (!iphoneXFound) {
      await page.screenshot({ path: 'test-results/no-iphone-found.png' });
    }
    
    expect(iphoneXFound).toBe(true);
    
    // Click on cart link to navigate to cart page
    const cartLinks = page.locator('a:has-text("Cart")');
    if (await cartLinks.count() > 0) {
      await cartLinks.first().click();
    } else {
      // Try alternative cart navigation
      await page.locator('[routerlink*="cart"]').click();
    }
    
    // Wait for cart page to load
    await page.waitForSelector('table', { timeout: 10000 });
    
    // Take screenshot of cart
    await page.screenshot({ path: 'test-results/cart-page.png' });
    
    // Verify iPhone X is in the cart
    const cartItems = await page.locator('table tbody').textContent();
    expect(cartItems).toContain('iPhone X');
    
    // Click Checkout button
    await page.locator('button:has-text("Checkout")').click();
    
    // Wait for checkout page
    await page.waitForSelector('input[class*="country"]', { timeout: 10000 });
    
    // Take screenshot of checkout
    await page.screenshot({ path: 'test-results/checkout-page.png' });
    
    // Select country
    const countryInput = page.locator('input[class*="country"]');
    await countryInput.fill('India');
    
    // Wait for and select India from dropdown
    await page.waitForSelector('.suggestions button, .suggestions a', { timeout: 5000 });
    await page.locator('button:has-text("India")').first().click();
    
    // Accept terms
    const termsCheckbox = page.locator('input[type="checkbox"]');
    if (await termsCheckbox.isVisible()) {
      await termsCheckbox.check();
    }
    
    // Click Purchase button
    await page.locator('input[type="submit"]').click();
    
    // Wait for success message
    await page.waitForSelector('text=Thank you', { timeout: 10000 });
    
    // Take screenshot of success page
    await page.screenshot({ path: 'test-results/success-page.png' });
    
    // Verify purchase success
    const successAlert = page.locator('.alert.alert-success');
    await expect(successAlert).toBeVisible();
    
    const successText = await successAlert.textContent();
    expect(successText).toContain('Thank you');
  });
});
