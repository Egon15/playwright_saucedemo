import { Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.inventoryItems = page.getByTestId("inventory-item");
  }

  private getProductCard(productName: string): Locator {
    return this.inventoryItems.filter({ hasText: productName });
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.getProductCard(productName)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async addProductsToCart(productNames: readonly string[]): Promise<void> {
    for (const productName of productNames) {
      await this.addProductToCart(productName);
    }
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
