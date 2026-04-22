import { Page, expect } from '@playwright/test';
import { LOCATORS } from '../LOCATORS/locators';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  nextBtn = () => this.page.locator(LOCATORS.CheckoutPage.nextBtn).first();
  orderSummaryTitle = () => this.page.locator(LOCATORS.CheckoutPage.orderSummaryTitle);
  orderItemCount = () => this.page.locator(LOCATORS.CheckoutPage.orderItemCount);
  productName = () => this.page.locator(LOCATORS.CheckoutPage.productName);
  totalPrice = () => this.page.locator(LOCATORS.CheckoutPage.totalPrice);

  async verifyOrderSummary() {
    await this.nextBtn().waitFor({ state: 'visible' });
    await expect(this.productName()).toBeVisible();
    await expect(this.totalPrice()).toBeVisible();
    console.log('Order summary verified successfully');
  }

  async clickNext() {
    await this.nextBtn().waitFor({ state: 'visible' });
    await this.nextBtn().click();
    console.log('Next button clicked successfully');
  }
}