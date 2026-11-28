
const{test,expect}=require('@playwright/test');
const {LoginPage}=require('../../pages/LoginPage');
const data=require('../../utils/testData');

test.describe("REGRESSION TESTING",()=>{

    for(const i of  data.loginData){

         test(`REG03_Datadriven_Login-${i.username} - ${i.expectedResult}`,async({page})=>{
               const LoginPage1=new LoginPage(page);
            await page.goto('https://www.saucedemo.com/');
            await LoginPage1.login(i.username,i.password);
            if (i.expectedResult === 'success') {
                await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
                }
             else {
                await expect(page.locator('[data-test="error"]')).toBeVisible();
            }

        })
}
})