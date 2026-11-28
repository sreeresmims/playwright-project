//given local name for test as base
const{test:base,expect}=require('@playwright/test');
const { InventoryPage } = require('../pages/InventoryPage');
//extend() allows us to add our own custom fixtures
//Create a fixture called cartWithItem. Give it a browser page, 
// let it prepare the cart, and then provide that page to the test.
const test = base.extend({
  
  cartWithItem: async ({ page }, use) => {
      const InventoryPage1=new InventoryPage(page);
      await page.goto('https://www.saucedemo.com/inventory.html');
       await InventoryPage1.additem();
       await InventoryPage1.cart();

       await use({ page, InventoryPage });
    //This tells Playwright:"The setup is ready. Now let the test use these resources."
}


});
module.exports={test,expect};