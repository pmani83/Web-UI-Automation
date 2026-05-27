import { test, expect } from '@playwright/test';

test('Negative Test - Empty First Name Validation', async ({ page }) => {

  // Open application
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  // Add product
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  // Open cart
  await page.click('[data-test="shopping-cart-link"]');

  // Checkout
  await page.click('[data-test="checkout"]');

  // Leave First Name empty
  await page.fill('[data-test="lastName"]', 'Prakash');
  await page.fill('[data-test="postalCode"]', '641023');

  // Continue
  await page.click('[data-test="continue"]');

  // Capture error message
  const errorMessage = await page.locator('[data-test="error"]').textContent();

  // Print message in console
  console.log('Validation Message:', errorMessage);
 
  await expect(page.locator('[data-test="error"]'))
    .toContainText('First Name is required');

});