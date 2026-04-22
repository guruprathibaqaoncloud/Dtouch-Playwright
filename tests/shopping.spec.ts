import { test } from '@playwright/test';
import { HomePage } from '../pages/home_page';
import { ProductPage } from '../pages/product_page';
import { CartPage } from '../pages/cart_page';
import { CheckoutPage } from '../pages/checkout_page';
import { PaymentPage } from '../pages/payment_page';
import { OrderConfirmationPage } from '../pages/order_confirmation_page';
import { testConfig } from '../config/testConfig';
import { testData } from '../fixtures/testData';
import { PricingAndConsistency } from '../pages/pricing_consistency';


let cartProductName: string;
let cartTotal: number;

test.describe('Checkout Flow - Advantage Online Shopping', () => {  
             
  test('complete checkout and display order confirmation after MasterCredit payment', async ({ page }) => { 
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const payment = new PaymentPage(page);
  const confirmation = new OrderConfirmationPage(page);
  const pricing = new PricingAndConsistency(page);

  await test.step('Open home page and login', async () => {
    await home.open(testConfig.baseURL);
    await home.login(testConfig.user.username, testConfig.user.password);
  });

  await test.step('Search and add product to cart', async () => {
    await home.searchProduct(testData.product);
    await product.selectProduct(testData.product);
    await product.addToCart();
    await product.goToCart();
  });

  await test.step('Verify product is displayed in cart', async () => {
    await cart.verifyProduct(testData.product);
  });

  await test.step('Capture cart details', async () => {
    cartProductName = await cart.getCartProductName();
    cartTotal = await cart.getCartTotal();
  });

  await test.step('verify remove functionality', async () => {
    await cart.cartRemoveCheck();
    await cart.continueShopping();
    await cart.waitForEmptyCartHidden();
    await home.waitForHomePage();
    await home.searchProduct(testData.product);
    await product.selectProduct(testData.product);
    await product.addToCart();
    await product.goToCart();
  });

  await test.step('verify edit functionality', async () => {
    await cart.cartEditCheck();
    await cart.cartAddPlusCheck();
    await product.addToCart();
    await product.goToCart();
  });

  await test.step('Proceed to checkout and verify order summary is displayed', async () => {
    await cart.proceedToCheckout();
    await checkout.verifyOrderSummary();
  });

  await test.step('Verify pricing and consistency', async () => {
    await pricing.verifyPricingLogic();
    await pricing.verifyDataConsistency(cartProductName, cartTotal);
  });

  await test.step('Verify user session behavior and persistence', async () => {
    await home.signOut();
    await home.waitForHomePage();
    await home.login(testConfig.user.username, testConfig.user.password);
  });

  await test.step('Verify cart persistence after login', async () => {
    await product.goToCart();
    await cart.proceedToCheckout();
  });

  await test.step('Complete payment using MasterCredit card', async () => {
    await checkout.clickNext();
    await payment.payUsingMasterCredit();
  });

  await test.step('Verify order confirmation', async () => {
    await confirmation.verifyOrderSuccess();
  });
});
})