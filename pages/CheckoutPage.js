
const{expect}=require('@playwright/test');
class CheckoutPage{

  constructor(page){
    this.page=page;
    this.checkoutButton=page.locator('[data-test="checkout"]');
    this.firstname=page.locator('[data-test="firstName"]');
    this.lastname=page.locator('[data-test="lastName"]');
    this.postalcode=page.locator('[data-test="postalCode"]');
    this.continueButton=page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.successMessage =page.locator('[data-test="complete-header"]');
  }
async checkoutClick(){
    await this.checkoutButton.click();

}
async finish(){
  await this.finishButton.click();
}
async checkoutdetails(firstName,lastName,postalCode){
   await  this.firstname.fill(firstName);
   await this.lastname.fill(lastName);
    await this.postalcode.fill(postalCode);
}
async continueclick(){
   await this.continueButton.click();
}
async verifySuccessmsg(){
    await expect(this.successMessage).toContainText("Thank you for your order!");

}
}
module.exports={CheckoutPage};