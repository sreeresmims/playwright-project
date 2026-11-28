const{test,expect}=require('@playwright/test');
const{CheckoutPage}=require('../pages/CheckoutPage');
const data =require('../utils/testData');
test('CheckoutTest',async( { page } )=>{
    const checkout1=new CheckoutPage(page);
    await page.goto('https://www.saucedemo.com/cart.html');

    await checkout1.checkoutClick();
    await checkout1.checkoutdetails(data.firstName, data.lastName, data.postalCode);
    await checkout1.continueclick();
     await checkout1.finish();
    await checkout1.verifySuccessmsg();

});