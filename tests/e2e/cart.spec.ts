import { test, expect } from '../../src/fixtures';

test('adding a product to the cart updates the badge', async ({ loginPage, inventoryPage, cartPage }) => {
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addToCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack']);
});
