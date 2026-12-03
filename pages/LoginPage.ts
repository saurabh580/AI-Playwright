import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly errorMsg: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginBtn = page.locator('[data-test="login-button"]');
    this.errorMsg = page.locator('[data-test="error"]');
  }

  async goto() { await super.goto('https://www.saucedemo.com/'); }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }

  async assertOnInventory() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.page.locator('.inventory_list')).toBeVisible();
  }

  async assertErrorContains(text: string) {
    await expect(this.errorMsg).toContainText(text);
  }
}