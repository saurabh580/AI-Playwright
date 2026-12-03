import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../fixtures/users';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
});

test('Cart shows 2 items with correct names', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.addItemByName('Sauce Labs Backpack');
  await inv.addItemByName('Sauce Labs Bike Light');
  await inv.goToCart();
  const cart = new CartPage(page);
  await cart.assertItemCount(2);
  await expect(page.locator('text=Sauce Labs Backpack')).toBeVisible();
});

test('Remove 1 item updates cart', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.addItemByName('Sauce Labs Backpack');
  await inv.addItemByName('Sauce Labs Bike Light');
  await inv.goToCart();
  const cart = new CartPage(page);
  await cart.removeItemByName('Sauce Labs Bike Light');
  await cart.assertItemCount(1);
});

test('Continue shopping returns to inventory, cart persists', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.addItemByName('Sauce Labs Backpack');
  await inv.goToCart();
  const cart = new CartPage(page);
  await cart.continueShoppingBtn.click();
  await expect(page).toHaveURL(/.*inventory.html/);
  await inv.assertCartCount(1);
});