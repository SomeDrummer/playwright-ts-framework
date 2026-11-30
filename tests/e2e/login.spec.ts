import { test, expect } from '../../src/fixtures';

test('standard user logs in and sees the inventory', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(inventoryPage.title).toHaveText('Products');
});
