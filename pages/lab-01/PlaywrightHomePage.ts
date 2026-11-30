import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class PlaywrightHomePage extends BasePage {
  readonly getStartedLink: Locator;

  constructor(page: Page) {
    super(page, "https://playwright.dev");
    this.getStartedLink = page.getByRole("link", { name: "Get started" });
  }
}
