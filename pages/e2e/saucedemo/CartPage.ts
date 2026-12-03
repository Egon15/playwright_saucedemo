import { Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly cartBadge: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.getByTestId("inventory-item");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
    this.continueShoppingButton = page.getByRole("button", {
      name: "Continue Shopping",
    });
  }

  getCartItemByName(productName: string): Locator {
    return this.cartItems.getByText(productName, { exact: true });
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
