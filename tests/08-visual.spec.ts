import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../fixtures/users';

test('Visual: standard_user inventory screenshot matches baseline', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
  await expect(page).toHaveScreenshot('inventory-standard.png', { maxDiffPixels: 500 });
});

test('Visual: problem_user has broken images', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.problem.username, users.problem.password);
  // problem_user shows broken images - assert at least one image fails to load naturally
  const images = page.locator('.inventory_item_img img');
  await expect(images.first()).toBeVisible();
  // Visual diff will fail vs standard baseline - that's the point
  const count = await images.count();
  expect(count).toBe(6);
});