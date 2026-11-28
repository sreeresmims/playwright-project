const{test,expect}=require('@playwright/test');
const {LoginPage}=require('../../pages/LoginPage');
const {InventoryPage}=require('../../pages/InventoryPage');
const {CheckoutPage}=require('../../pages/CheckoutPage');

 test.describe("REGRESSION TESTING",()=>{
    test('REG01_CreateOrder',async({page})=>{
        const LoginPage1=new LoginPage(page);
        const InventoryPage1=new InventoryPage(page);
        const CheckoutPage1=new CheckoutPage(page);

        await page.goto('https://www.saucedemo.com/');
        await LoginPage1.login('standard_user','secret_sauce');
        
        await InventoryPage1.additem();
        await InventoryPage1.cart();

        await CheckoutPage1.checkoutClick();
        await CheckoutPage1.checkoutdetails( 'John','Doe','682001');
        await CheckoutPage1.continueclick();
        await CheckoutPage1.finish();
        
        await CheckoutPage1.verifySuccessmsg();
        //successMessage identifies the element on the webpage.
        //.innerText() retrieves the text displayed inside that element.

        console.log("......message",await CheckoutPage1.successMessage.innerText());
    })


})





