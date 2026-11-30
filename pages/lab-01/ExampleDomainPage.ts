import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ExampleDomainPage extends BasePage {
  readonly pagePara: Locator;

  constructor(page: Page) {
    super(page, "https://example.com");

    this.pagePara = page.getByText(
      "This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.",
      { exact: true },
    );
  }
}
