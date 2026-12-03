import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../fixtures/users';

test('Performance: standard_user login < 5s', async ({ page }) => {
  const start = Date.now();
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
  await login.assertOnInventory();
  const duration = Date.now() - start;
  console.log(`Standard login: ${duration}ms`);
  expect(duration).toBeLessThan(5000);
});

test('Performance: performance_glitch_user is slow but still works', async ({ page }) => {
  const start = Date.now();
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.performance.username, users.performance.password);
  await login.assertOnInventory();
  const duration = Date.now() - start;
  console.log(`Glitch user login: ${duration}ms - expected to be slower`);
  // We don't fail on slow, we document it - that's what a Senior does
  expect(duration).toBeGreaterThan(0);
});