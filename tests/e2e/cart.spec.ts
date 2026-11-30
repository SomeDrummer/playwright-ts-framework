import { test, expect } from '../../src/fixtures';

const PRODUCT = 'Sauce Labs Backpack';

test('adding a product updates the cart badge', async ({ loggedInInventoryPage }) => {
  await loggedInInventoryPage.addToCart(PRODUCT);
  await expect(loggedInInventoryPage.cartBadge).toHaveText('1');
});

test('an added product appears in the cart', async ({ loggedInInventoryPage, cartPage }) => {
  await loggedInInventoryPage.addToCart(PRODUCT);
  await loggedInInventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText([PRODUCT]);
});

test('a removed product disappears from the cart', async ({ loggedInInventoryPage, cartPage }) => {
  await loggedInInventoryPage.addToCart(PRODUCT);
  await loggedInInventoryPage.openCart();
  await cartPage.remove(PRODUCT);
  await expect(cartPage.itemNames).toHaveCount(0);
});