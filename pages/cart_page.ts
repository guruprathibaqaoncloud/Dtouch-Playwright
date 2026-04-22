import { Page, expect } from '@playwright/test';
import { LOCATORS } from '../LOCATORS/locators';

export class CartPage {
  constructor(private readonly page: Page) { }

  productName = () => this.page.locator(LOCATORS.CartPage.productName);
  productPrice = () => this.page.locator(LOCATORS.CartPage.productPrice);
  checkoutBtn = () => this.page.locator(LOCATORS.CartPage.checkoutBtn);
  removeBtn = () => this.page.getByText(LOCATORS.CartPage.removeBtn, { exact: true });
  continueShoppingLink = () => this.page.getByRole('link', { name: LOCATORS.CartPage.continueShoppingLink });
  editBtn = () => this.page.getByText(LOCATORS.CartPage.editBtn);
  addPlusBtn = () => this.page.locator(LOCATORS.CartPage.addPlusBtn);
  checkoutPopup = () => this.page.locator(LOCATORS.CartPage.checkoutPopup);

  async verifyProduct(name: string) {
    await expect(this.productName()).toContainText(name);
    console.log(`Product ${name} is present in the cart`);
  }

  async proceedToCheckout() {
    await this.checkoutBtn().waitFor({ state: 'visible' });
    await this.checkoutBtn().click();
    console.log('Checkout button clicked successfully');
    await expect(this.checkoutPopup().first()).toBeHidden();
  }
  async cartRemoveCheck() {
    await this.removeBtn().waitFor({ state: 'visible' });
    await this.removeBtn().click();
    console.log('Remove button clicked successfully');

  }
  async continueShopping() {
    await this.continueShoppingLink().waitFor({ state: 'visible' });
    await this.continueShoppingLink().click();
    console.log('Continue Shopping link clicked successfully');
  }

  async cartEditCheck() {
    await this.checkoutBtn().waitFor({ state: 'visible' });
    await this.editBtn().waitFor({ state: 'visible' });
    await this.editBtn().click();
    console.log('Edit button clicked successfully');

  }

  async cartAddPlusCheck() {
    await this.addPlusBtn().waitFor({ state: 'visible' });
    await this.addPlusBtn().click();
    console.log('Add Plus button clicked successfully');
  }

  async getCartTotal(): Promise<number> {
    const text = await this.productPrice().innerText();
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }

  async getCartProductName(): Promise<string> {
    return (await this.productName().innerText()).trim();
  }

  async waitForEmptyCartHidden(){
    await expect(this.page.locator(LOCATORS.CartPage.emptyCart)).toBeHidden();
  }
}