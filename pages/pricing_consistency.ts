import { Page, expect } from '@playwright/test';
import { LOCATORS } from '../LOCATORS/locators';

export class PricingAndConsistency {
  constructor(private readonly page: Page) { }

  totalPrice = () => this.page.locator(LOCATORS.PricingAndConsistency.totalPrice);
  productName = () => this.page.locator(LOCATORS.PricingAndConsistency.productName);
  shippingPrice = () => this.page.locator(LOCATORS.PricingAndConsistency.shippingPrice);

  async verifyPricingLogic() {
    const totalText = await this.totalPrice().innerText();
    const shippingText = await this.shippingPrice().innerText();

    const total = parseFloat(totalText.replace(/[^0-9.]/g, ''));
    const shipping = parseFloat(shippingText.replace(/[^0-9.]/g, ''));

    expect(total).toBeGreaterThan(0);
    expect(shipping).toBeGreaterThanOrEqual(0);
    expect(total).toBeGreaterThan(shipping);
    console.log(`Pricing logic verified — Total: $${total}, Shipping: $${shipping}`);
  }

  async verifyDataConsistency(cartProductName: string, cartTotal: number) {
    const checkoutProduct = (await this.productName().innerText()).trim();
    const totalText = await this.totalPrice().innerText();
    const checkoutTotal = parseFloat(totalText.replace(/[^0-9.]/g, ''));


    expect(checkoutProduct).toContain(cartProductName);
    expect(checkoutTotal).toBeGreaterThanOrEqual(cartTotal);
    console.log('Data consistency verified across cart and checkout');
  }
}