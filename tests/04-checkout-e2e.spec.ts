import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../fixtures/users';

test('E2E: Login -> Add 2 -> Cart -> Checkout -> Finish', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);

  const inv = new InventoryPage(page);
  await inv.addItemByName('Sauce Labs Backpack');
  await inv.addItemByName('Sauce Labs Bike Light');
  await inv.goToCart();

  const cart = new CartPage(page);
  await cart.assertItemCount(2);
  await cart.checkout();

  const checkout = new CheckoutPage(page);
  await checkout.fillInfo('Saurabh', 'Gaur', '110001');

  // Verify total exists and finish
  await expect(checkout.totalLabel).toContainText('Total: $');
  await checkout.finish();
  await checkout.assertOrderComplete();
});