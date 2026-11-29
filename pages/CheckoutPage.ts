import { Page, Locator } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutBtn: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueBtn: Locator;
  readonly subtotalLabel: Locator;
  readonly finishBtn: Locator;
  readonly confirmationHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutBtn = page.getByRole("button", {
      name: "Checkout",
      exact: true,
    });
    this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
    this.lastNameInput = page.getByRole("textbox", {
      name: "Last Name",
      exact: true,
    });
    this.postalCodeInput = page.getByRole("textbox", {
      name: "Zip/Postal Code",
      exact: true,
    });
    this.continueBtn = page.getByRole("button", { name: "Continue" });
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.finishBtn = page.getByRole("button", { name: "Finish" });
    this.confirmationHeader = page.getByRole("heading", {
      name: "Thank you for your order!",
      level: 2,
    });
  }

  async proceedToCheckout(first: string, last: string, zip: string) {
    await this.checkoutBtn.click();
    await this.firstNameInput.fill(first);
    await this.lastNameInput.fill(last);
    await this.postalCodeInput.fill(zip);
    await this.continueBtn.click();
  }

  async finishOrder() {
    await this.finishBtn.click();
  }
}
