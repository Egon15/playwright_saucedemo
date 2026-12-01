import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DynamicPropertiesPage extends BasePage {
  readonly enableAfterButton: Locator;
  readonly visibleAfterButton: Locator;
  readonly randomIdParagraph: Locator;

  constructor(page: Page) {
    super(page);
    this.enableAfterButton = page.locator("#enableAfter");
    this.visibleAfterButton = page.locator("#visibleAfter");
    this.randomIdParagraph = page.getByText("This text has random Id");
  }

  async goto(): Promise<void> {
    await this.navigateTo("/dynamic-properties");
  }

  async getRandomParagraphId(): Promise<string | null> {
    return this.randomIdParagraph.getAttribute("id");
  }
}
