const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const{InventoryPage}=require('../pages/InventoryPage');

const data =require('../utils/testData');

test('Purchase flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventory1=new InventoryPage(page);

    await page.goto('https://www.saucedemo.com');
    
    console.log(data);
    await loginPage.login(data.username,data.password);
    await inventory1.additem();
    await inventory1.cart();
    
    
});