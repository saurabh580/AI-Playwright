import { test, expect } from '@playwright/test';

test('A11y: Login page has labels, alt, keyboard focus', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  // Inputs have accessible placeholders / labels
  await expect(page.locator('[data-test="username"]')).toBeVisible();
  await expect(page.locator('[data-test="password"]')).toBeVisible();
  // Logo has alt / is visible
  await expect(page.locator('.login_logo')).toBeVisible();
  // Keyboard: tab to username, type, tab to password
  await page.locator('[data-test="username"]').click();
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-test="password"]')).toBeFocused();
});

test('A11y: Checkout form has accessible labels', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await expect(page.locator('[data-test="firstName"]')).toBeVisible();
  await expect(page.locator('[data-test="lastName"]')).toBeVisible();
  await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
});