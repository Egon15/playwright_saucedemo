import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class RadioButtonPage extends BasePage {
  readonly yesLabel: Locator;
  readonly yesRadio: Locator;
  readonly impressiveLabel: Locator;
  readonly impressiveRadio: Locator;
  readonly noRadio: Locator;
  readonly resultText: Locator;

  constructor(page: Page) {
    super(page);
    this.yesLabel = page.locator("label[for='yesRadio']");
    this.yesRadio = page.locator("#yesRadio");
    this.impressiveLabel = page.locator("label[for='impressiveRadio']");
    this.impressiveRadio = page.locator("#impressiveRadio");
    this.noRadio = page.locator("#noRadio");
    this.resultText = page.locator(".text-success");
  }

  async goto(): Promise<void> {
    await this.navigateTo("/radio-button");
  }

  async selectYes(): Promise<void> {
    await this.yesLabel.click();
  }

  async selectImpressive(): Promise<void> {
    await this.impressiveLabel.click();
  }
}
