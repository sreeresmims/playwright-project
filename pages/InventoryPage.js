class InventoryPage{
    constructor(page){
        this.page=page;
        this.shirt=page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
        this.cartlink=page.locator('[data-test="shopping-cart-link"]');

        //^= selector means “starts with.”
        this.removeButton=page.locator('[data-test^="remove"]');

    }
    async additem(){
       await this.shirt.click();
    }
    async cart(){
       await  this.cartlink.click();
    }
    async removeItem(){
        await this.removeButton.click();
    }
}
module.exports={InventoryPage};