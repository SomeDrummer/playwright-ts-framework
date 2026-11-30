import { users } from '../../src/data/users';
import { test, expect } from '../../src/fixtures';

test('standard user logs in and sees the inventory', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(users.standard);

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(inventoryPage.title).toHaveText('Products');
});

test('locked out user sees an error message', async ({ page, loginPage }) => {
  await loginPage.open();
  await loginPage.login(users.lockedOut);

  await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).not.toHaveURL(/inventory\.html/);
});
