import { type Locator, type Page } from "@playwright/test";

export class ParaBankHomePage {
  static readonly URL = "https://parabank.parasoft.com/parabank/index.htm";

  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#loginPanel input[name="username"]');
    this.passwordInput = page.locator('#loginPanel input[name="password"]');
    this.registerLink = page.getByRole("link", { name: "Register" });
  }

  async goto(): Promise<void> {
    await this.page.goto(ParaBankHomePage.URL, {
      waitUntil: "domcontentloaded",
    });
  }

  async clickRegister(): Promise<void> {
    await this.registerLink.click();
  }
}
