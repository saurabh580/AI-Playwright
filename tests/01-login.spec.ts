import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../fixtures/users';

test('Login success - standard_user lands on inventory', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.standard.username, users.standard.password);
  await login.assertOnInventory();
});

test('Locked out user shows real error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.locked.username, users.locked.password);
  await login.assertErrorContains('locked out');
});

test('Wrong password shows error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'wrong123');
  await login.assertErrorContains('Username and password do not match');
});

test('Empty fields show error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('', '');
  await login.assertErrorContains('Username is required');
});