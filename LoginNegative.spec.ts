import { test, expect } from '@playwright/test';

test('Negative: Login with invalid credentials', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  // Invalid username and password
  await page.locator('[data-test="username"]').fill('wrong_user');
  await page.locator('[data-test="password"]').fill('wrong_password');

  await page.locator('[data-test="login-button"]').click();

  // Capture error message
  const errorMessage = await page.locator('[data-test="error"]').textContent();

  // Print in console
  console.log('Error Message:', errorMessage);

  // Validation
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username and password do not match');
});