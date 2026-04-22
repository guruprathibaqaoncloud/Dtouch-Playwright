import { Page, expect } from '@playwright/test';
import { LOCATORS } from '../LOCATORS/locators';

export class ProductPage {
  constructor(private readonly page: Page) { }

  productCard = (name: string) => this.page.locator(LOCATORS.ProductPage.productName, { hasText: name });
  addToCartBtn = () => this.page.locator(LOCATORS.ProductPage.addToCartBtn);
  cartIcon = () => this.page.locator(LOCATORS.ProductPage.cartIcon);


  async selectProduct(name: string) {
    await this.page.waitForSelector(LOCATORS.ProductPage.productName);
    await this.productCard(name).first().click();
    console.log(`Product ${name} clicked successfully`);
  }

  async addToCart() {
    await this.addToCartBtn().waitFor({ state: 'visible' });
    await this.addToCartBtn().click();
    console.log('Add to Cart button clicked successfully');
    await expect(this.page.locator(LOCATORS.ProductPage.checkoutPopup).first()).toBeHidden();
  }

  async goToCart() {
    await this.cartIcon().waitFor({ state: 'visible' });
    await this.cartIcon().click();
    console.log('Cart icon clicked successfully');
  }
}