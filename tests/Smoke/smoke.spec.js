const{test,expect}=require('@playwright/test');
const{LoginPage}=require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');

test.describe('Smoke Tests-Login',()=>{
    //test one
    test('SMK01-Verify user can login sucessfully', async({page})=> {
        await page.goto('https://www.saucedemo.com/');
        const loginPage1=new LoginPage(page);
        await loginPage1.login('standard_user','secret_sauce');
       // Verify login success
       await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    });
    //test2
   test('SMK02-verify error Invalid usercase',async({page})=>{
     await page.goto('https://www.saucedemo.com/');
      const loginPage1=new LoginPage(page);
      await loginPage1.login('standard','secret_sauce');
      // Verify the error message
      await expect(page.locator('[data-test="error"]')).toContainText(
      'Username and password do not match any user in this service'
    );
    })
    //test3
    test('SMK03-Product add to cart', async({page})=>{
        const inventoryPage1=new InventoryPage(page);
        await page.goto('https://www.saucedemo.com/inventory.html');
        await inventoryPage1.additem();
        await inventoryPage1.cart();

        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
   

    })
   
});