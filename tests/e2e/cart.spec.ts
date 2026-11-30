import { test, expect } from '../../src/fixtures';

test('adding a product to the cart updates the badge', async ({ loggedInInventoryPage, cartPage }) => {
  await loggedInInventoryPage.addToCart('Sauce Labs Backpack');
  await expect(loggedInInventoryPage.cartBadge).toHaveText('1');

  await loggedInInventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack']);
});
