import { test, expect } from '@playwright/test';

test('SauceDemo Checkout Flow', async ({ page }) => {

  // Open application
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  // Verify login success
  await expect(page).toHaveURL(/inventory/);

  // Add product to cart
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  // Open cart
  await page.click('[data-test="shopping-cart-link"]');

  // Checkout
  await page.click('[data-test="checkout"]');

  // Enter customer details
  await page.fill('[data-test="firstName"]', 'Manikandan');
  await page.fill('[data-test="lastName"]', 'Prakash');
  await page.fill('[data-test="postalCode"]', '641023');

  // Continue checkout
  await page.click('[data-test="continue"]');

  // Validation
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');

});