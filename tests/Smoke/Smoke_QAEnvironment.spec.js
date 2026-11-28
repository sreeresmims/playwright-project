const{test ,expect}=require('@playwright/test');
const{LoginPage}=require('../../pages/LoginPage');
const{ InventoryPage } = require('../../pages/InventoryPage');
test.describe('Smoke Tests-Login',()=>{
    //test one
    test('SMK01-Verify user can login sucessfully', async({page})=> {

        //navigate to environment
        const url=process.env.BASE_URL
        await page.goto(url);

        const loginPage1=new LoginPage(page);
        await loginPage1.login('standard_user','secret_sauce');
       // Verify login success
       await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    })
});