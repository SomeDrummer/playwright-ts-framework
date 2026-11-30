import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../data/users';
import { PostsApi } from '../api/PostsApi';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  loggedInInventoryPage: InventoryPage;
  postsApi: PostsApi;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  loggedInInventoryPage: async ({ page, loginPage, inventoryPage }, use) => {
    await loginPage.open();
    await loginPage.login(users.standard);
    await expect(page).toHaveURL(/inventory\.html/);
    await use(inventoryPage);
  },
  postsApi: async ({ request }, use) => {
    await use(new PostsApi(request));
  },
});

export { expect } from '@playwright/test';
