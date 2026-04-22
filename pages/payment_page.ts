import { Page, expect } from '@playwright/test';
import { LOCATORS } from '../LOCATORS/locators';

export class PaymentPage {
  constructor(private readonly page: Page) {}

  masterCreditOption = () => this.page.locator(LOCATORS.PaymentPage.masterCreditOption);
  cardNumberInput = () => this.page.locator(LOCATORS.PaymentPage.cardNumberInput);
  cvvInput = () => this.page.locator(LOCATORS.PaymentPage.cvvInput);
  cardHolderInput = () => this.page.locator(LOCATORS.PaymentPage.cardHolderInput);
  editCardBtn = () => this.page.locator(LOCATORS.PaymentPage.editCardBtn);
  saveProfileCheckbox = () => this.page.locator(LOCATORS.PaymentPage.saveProfileCheckbox);
  payNowButton = () => this.page.locator(LOCATORS.PaymentPage.payNowButton);

  async selectMasterCredit() {
    await expect(this.masterCreditOption()).toBeVisible();
    await this.masterCreditOption().click();
    console.log('Master credit option selected successfully');
  }

  async clickPayBtn() {
    await this.payNowButton().click();
    console.log('Pay Now button clicked successfully with saved card');
  }

  async fillCardDetails() {
    if (await this.editCardBtn().isVisible()) {
      console.log("Saved card detected → Skipping edit and filling");
      await this.clickPayBtn();

    } else {
      console.log("No saved card → Filling new card details");

      await this.cardNumberInput().waitFor({ state: 'visible' });
      await this.cardNumberInput().fill('424242424242');
      await expect(this.cardNumberInput()).toHaveValue(/4242/);
      await this.cardNumberInput().blur();

      await this.cvvInput().fill('123');
      await this.cvvInput().press('Enter');

      await this.cardHolderInput().fill('Guru');
      await this.cardHolderInput().press('Enter');
      console.log('Card details filled successfully');
      await this.clickPayBtn();

    }
  }

  async payUsingMasterCredit() {
    await this.selectMasterCredit();
    await this.fillCardDetails();
  }
}