const{test,expect}=require('@playwright/test');
const {LoginPage}=require('../../pages/LoginPage');
const {InventoryPage}=require('../../pages/InventoryPage');
const {CheckoutPage}=require('../../pages/CheckoutPage');

test.describe('RegressionTest',()=>{
    test('REG02_REMOVE_ITEM',async({page})=> {
        const LoginPage1=new LoginPage(page);
        const InventoryPage1=new InventoryPage(page);
        const CheckoutPage1=new CheckoutPage(page);
        await page.goto('https://www.saucedemo.com/');
        await LoginPage1.login('standard_user','secret_sauce');

         // Add an item before opening the cart
        await InventoryPage1.additem();
        await InventoryPage1.cart();

       await expect(page.locator('.cart_item')).toHaveCount(1);
       //remove item
        await InventoryPage1.cart();
        await InventoryPage1.removeItem();

         // Verify item is removed

       await expect(page.locator('.cart_item')).toHaveCount(0);
    })
})
