import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SauceDemoInventoryPage extends BasePage {
  readonly url = "https://www.saucedemo.com/";

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly sortDropdown: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.sortDropdown = page.getByRole("combobox");
    this.menuButton = page.getByRole("button", { name: "Open Menu" });
  }

  async openAndLogin(username: string, password: string): Promise<void> {
    await this.goto(this.url);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async sortByLabel(label: string): Promise<void> {
    await this.sortDropdown.selectOption({ label });
  }

  async sortByValue(value: string): Promise<void> {
    await this.sortDropdown.selectOption({ value });
  }

  async sortByIndex(index: number): Promise<void> {
    await this.sortDropdown.selectOption({ index });
  }
}
