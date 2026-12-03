import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users, checkoutData } from '../fixtures/users';

// Data-driven login: same test, 2 users, different expected outcomes
for (const [key, user] of Object.entries(users)) {
  if (key === 'standard' || key === 'locked') {
    test(`Data-driven login: ${key} - ${user.desc}`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();
      await login.login(user.username, user.password);
      if (key === 'standard') await login.assertOnInventory();
      else await login.assertErrorContains('locked out');
    });
  }
}

// Data-driven checkout: same flow, 3 datasets
for (const data of checkoutData) {
  test(`Data-driven checkout: ${data.first} ${data.zip}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(users.standard.username, users.standard.password);
    const inv = new InventoryPage(page);
    await inv.addItemByName('Sauce Labs Backpack');
    await inv.goToCart();
    const cart = new CartPage(page);
    await cart.checkout();
    const c = new CheckoutPage(page);
    await c.fillInfo(data.first, data.last, data.zip);
    await c.finish();
    await c.assertOrderComplete();
  });
}