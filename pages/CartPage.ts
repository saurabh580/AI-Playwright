import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly checkoutBtn: Locator;
  readonly continueShoppingBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.continueShoppingBtn = page.locator('[data-test="continue-shopping"]');
  }

  async assertItemCount(count: number) { await expect(this.cartItems).toHaveCount(count); }
  async removeItemByName(name: string) {
    await this.page.locator(`[data-test="remove-${name.toLowerCase().replace(/ /g, '-')}"]`).click();
  }
  async checkout() { await this.checkoutBtn.click(); }
}