import { type Page } from "@playwright/test";

export abstract class BasePage {
  protected readonly page: Page;
  protected static readonly BASE_URL = "https://demoqa.com";

  constructor(page: Page) {
    this.page = page;
  }

  protected async navigateTo(path: string): Promise<void> {
    await this.page.goto(`${BasePage.BASE_URL}${path}`, {
      waitUntil: "domcontentloaded",
    });
  }

  async reload(): Promise<void> {
    await this.page.reload({ waitUntil: "domcontentloaded" });
  }
}
