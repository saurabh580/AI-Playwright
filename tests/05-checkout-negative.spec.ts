import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../fixtures/users';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
  const inv = new InventoryPage(page);
  await inv.addItemByName('Sauce Labs Backpack');
  await inv.goToCart();
  const cart = new CartPage(page);
  await cart.checkout();
});

test('Checkout empty First Name shows error', async ({ page }) => {
  const c = new CheckoutPage(page);
  await c.fillInfo('', 'Gaur', '110001');
  await c.assertError('First Name is required');
});

test('Checkout empty Zip shows error', async ({ page }) => {
  const c = new CheckoutPage(page);
  await c.fillInfo('Saurabh', 'Gaur', '');
  await c.assertError('Postal Code is required');
});

test('Checkout empty Last Name shows error', async ({ page }) => {
  const c = new CheckoutPage(page);
  await c.fillInfo('Saurabh', '', '110001');
  await c.assertError('Last Name is required');
});