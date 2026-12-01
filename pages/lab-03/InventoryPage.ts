import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly allAddToCartButtons: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByText("Products", { exact: true });
    this.inventoryItems = page.locator(".inventory_item");
    this.allAddToCartButtons = page.getByRole("button", {
      name: "Add to cart",
    });
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  getProductCard(productName: string): Locator {
    return this.inventoryItems.filter({ hasText: productName });
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.getProductCard(productName)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async addFirstProductToCart(): Promise<void> {
    await this.allAddToCartButtons.nth(0).click();
  }
}
