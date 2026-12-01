import { type Page } from "@playwright/test";

export abstract class BasePage {
  protected static readonly BASE_URL = "https://www.saucedemo.com";
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string = "/"): Promise<void> {
    const url = path.startsWith("http") ? path : `${BasePage.BASE_URL}${path}`;
    await this.page.goto(url);
  }
}
