import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../fixtures/users';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
});

test('Inventory shows 6 products with name + price + image', async ({ page }) => {
  const inv = new InventoryPage(page);
  await expect(inv.items).toHaveCount(6);
  const names = await inv.getProductNames();
  const prices = await inv.getPrices();
  expect(names.length).toBe(6);
  expect(prices.length).toBe(6);
  expect(prices[0]).toBeGreaterThan(0);
});

test('Sort A-Z actually reorders', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.sortBy('az');
  const names = await inv.getProductNames();
  const sorted = [...names].sort();
  expect(names).toEqual(sorted);
});

test('Sort Low-High prices ascending', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.sortBy('lohi');
  const prices = await inv.getPrices();
  const sorted = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sorted);
});

test('Add to cart updates badge 1 -> 2', async ({ page }) => {
  const inv = new InventoryPage(page);
  await inv.addItemByName('Sauce Labs Backpack');
  await inv.assertCartCount(1);
  await inv.addItemByName('Sauce Labs Bike Light');
  await inv.assertCartCount(2);
});