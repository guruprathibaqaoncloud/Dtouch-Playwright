export const LOCATORS = {
    HomePage: {
      userIcon: '#menuUserLink',
      usernameInput: 'input[name="username"]',
      passwordInput: 'input[name="password"]',
      signInBtn: '#sign_in_btn',
      searchIcon: '#menuSearch',
      searchInput: '#autoComplete',
      miniTitle: '#loginMiniTitle',
      myAccountOption: '#loginMiniTitle label[translate="My_account"]',
      myOrdersOption: '#loginMiniTitle label[translate="My_Orders"]',
      signOutOption: '#loginMiniTitle label[translate="Sign_out"]',
      speakersImg: '#speakersImg',
      tabletsImg: '#tabletsImg'
    },
  
    ProductPage: {
      productName: '.productName',
      addToCartBtn: 'button:has-text("ADD TO CART")',
      cartIcon: '#menuCart',
      checkoutPopup: '#checkOutPopUp'
    },
  
    CartPage: {
      productName: '.productName',
      productPrice: 'table.fixedTableEdgeCompatibility p.price',
      checkoutBtn: '#checkOutButton',
      removeBtn: 'REMOVE',
      continueShoppingLink: "CONTINUE SHOPPING",
      editBtn: 'EDIT',
      addPlusBtn: 'div.plus',
      checkoutPopup: '#checkOutPopUp',
      emptyCart:'.emptyCart'
    },
  
    CheckoutPage: {
      nextBtn: '#next_btn',
      orderSummaryTitle: '#userCart h5',
      orderItemCount: '.itemsCount',
      productName: '#userCart #toolTipCart h3',
      totalPrice: '.totalValue'
    },
  
    PaymentPage: {
      masterCreditOption: '.imgRadioButton img[alt="Master credit"]',
      cardNumberInput: '#creditCard',
      cvvInput: 'input[name="cvv_number"]',
      cardHolderInput: 'input[name="cardholder_name"]',
      editCardBtn: 'label.edit',
      saveProfileCheckbox: 'input[name="save_master_credit"]',
      payNowButton: '#pay_now_btn_MasterCredit'
    },
  
    OrderConfirmationPage: {
      successHeader: '#orderPaymentSuccess h2',
      trackingNumber: '#trackingNumberLabel',
      orderNumber: '#orderNumberLabel',
      paymentMethod: '#orderPaymentSuccess >> text=MasterCredit',
      totalAmount: '.total .floater',
      successMessage:'#orderPaymentSuccess',
      thankYouMessage: 'Thank you for buying with Advantage'
    },
  
    PricingAndConsistency: {
      totalPrice: '.totalValue',
      productName: '#userCart #toolTipCart h3',
      shippingPrice: '.shippingValue'
    }
  };
  