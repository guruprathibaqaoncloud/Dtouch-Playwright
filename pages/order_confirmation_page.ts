import { Page, expect } from '@playwright/test';
import { LOCATORS } from '../LOCATORS/locators';

export class OrderConfirmationPage {
  constructor(private readonly page: Page) {}

  successHeader = () => this.page.locator(LOCATORS.OrderConfirmationPage.successHeader);
  trackingNumber = () => this.page.locator(LOCATORS.OrderConfirmationPage.trackingNumber);
  orderNumber = () => this.page.locator(LOCATORS.OrderConfirmationPage.orderNumber);
  paymentMethod = () => this.page.locator(LOCATORS.OrderConfirmationPage.paymentMethod);
  totalAmount = () => this.page.locator(LOCATORS.OrderConfirmationPage.totalAmount);

  async verifyOrderSuccess() {
    await this.successHeader().waitFor({ state: 'visible' });
    await this.page.waitForSelector(LOCATORS.OrderConfirmationPage.successMessage, { state: 'visible'});
    await expect(this.successHeader()).toBeVisible();
    await expect(this.successHeader()).toHaveText(LOCATORS.OrderConfirmationPage.thankYouMessage);

    await expect(this.trackingNumber()).toBeVisible();
    const tracking = await this.trackingNumber().innerText();
    expect(tracking).not.toEqual('');

    await expect(this.orderNumber()).toBeVisible();
    const order = await this.orderNumber().innerText();
    expect(order).not.toEqual('');

    await expect(this.paymentMethod()).toBeVisible();
    await expect(this.totalAmount()).toBeVisible();
    console.log(`Order placed successfully. Order#: ${order}, Tracking#: ${tracking}`);
  }
}