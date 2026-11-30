import { test, expect } from '../../src/fixtures';

test('añadir un producto al carrito actualiza el contador', async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addToCart('Sauce Labs Backpack');

  await expect(inventoryPage.cartBadge).toHaveText('1');
});
