import { Page } from '@playwright/test';
import { LOCATORS } from '../LOCATORS/locators';

export class HomePage {
  constructor(private readonly page: Page) {}

  userIcon = () => this.page.locator(LOCATORS.HomePage.userIcon);
  usernameInput = () => this.page.locator(LOCATORS.HomePage.usernameInput);
  passwordInput = () => this.page.locator(LOCATORS.HomePage.passwordInput);
  signInBtn = () => this.page.locator(LOCATORS.HomePage.signInBtn);
  searchIcon = () => this.page.locator(LOCATORS.HomePage.searchIcon).first();
  searchInput = () => this.page.locator(LOCATORS.HomePage.searchInput);
  miniTitle = () => this.page.locator(LOCATORS.HomePage.miniTitle);
  myAccountOption = () => this.page.locator(LOCATORS.HomePage.myAccountOption);
  myOrdersOption = () => this.page.locator(LOCATORS.HomePage.myOrdersOption);
  signOutOption = () => this.page.locator(LOCATORS.HomePage.signOutOption);

  async open(url: string) 
  { 
    await this.page.goto(url); 
  }

  async login(user: string, pass: string) {
    await this.userIcon().hover();
    await this.userIcon().waitFor({ state: 'visible' });
    await this.userIcon().click();
    await this.usernameInput().waitFor({ state: 'visible' });
    await this.usernameInput().fill(user);
    await this.passwordInput().fill(pass);
    await this.signInBtn().click();
    console.log('User signed in successfully');
  }

  async searchProduct(product: string) {
    await this.searchIcon().click();
    await this.searchInput().waitFor({ state: 'visible' });
    await this.searchInput().fill(product);
    await this.page.keyboard.press('Enter');
    console.log(`Searched for product: ${product}`);
  }

  async signOut() {
    await this.userIcon().click();
    await this.miniTitle().waitFor({ state: 'visible' });
    await this.signOutOption().click();
    console.log('User signed out successfully');
  }

  async waitForHomePage(){
    await this.page.locator('#speakersImg').waitFor({ state: 'visible' });
    await this.page.locator('#tabletsImg').waitFor({ state: 'visible' });

  }
}
