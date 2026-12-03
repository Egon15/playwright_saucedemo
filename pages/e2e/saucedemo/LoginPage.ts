import { Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";
import {
  SAUCEDEMO_URLS,
  SauceUser,
} from "../../../test-data/e2e/saucedemo.data";

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorBanner: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorBanner = page.getByTestId("error");
  }

  async open(): Promise<void> {
    await this.navigateTo(SAUCEDEMO_URLS.base);
  }

  async login(user: SauceUser): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }
}
