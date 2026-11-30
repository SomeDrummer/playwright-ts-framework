import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly itemNames: Locator;

  constructor(page: Page) {
    super(page);
    this.itemNames = page.getByTestId('inventory-item-name');
  }

  async remove(productName: string): Promise<void> {
  await this.page
    .getByTestId('inventory-item')
    .filter({ hasText: productName })
    .getByRole('button', { name: 'Remove' })
    .click();
}
}
