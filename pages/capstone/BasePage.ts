import { Page } from "@playwright/test";

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async blockAds(): Promise<void> {
    await this.page.route(
      /(doubleclick\.net|googlesyndication\.com|adservice\.google|adnxs\.com|amazon-adsystem)/i,
      (route) => route.abort(),
    );
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
  }
}
