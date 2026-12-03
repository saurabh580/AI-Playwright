import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly zip: Locator;
  readonly continueBtn: Locator;
  readonly finishBtn: Locator;
  readonly errorMsg: Locator;
  readonly totalLabel: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.zip = page.locator('[data-test="postalCode"]');
    this.continueBtn = page.locator('[data-test="continue"]');
    this.finishBtn = page.locator('[data-test="finish"]');
    this.errorMsg = page.locator('[data-test="error"]');
    this.totalLabel = page.locator('.summary_total_label');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  async fillInfo(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.zip.fill(zip);
    await this.continueBtn.click();
  }

  async finish() { await this.finishBtn.click(); }

  async assertOrderComplete() {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  async assertError(text: string) { await expect(this.errorMsg).toContainText(text); }
}