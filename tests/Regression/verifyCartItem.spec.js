const { test, expect } = require('../fixtures');

test.describe('RegressionTest - Cart', () => {

  test('REG04_VERIFY_CART_ITEM_DETAILS', async ({ cartWithItem }) => {

    const { page } = cartWithItem;

    // Verify one item is in the cart
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Verify product name
    await expect(page.locator('.inventory_item_name'))
      .toHaveText('Sauce Labs Bolt T-Shirt');

    // Verify product price
    await expect(page.locator('.inventory_item_price'))
      .toHaveText('$15.99');

  });

});