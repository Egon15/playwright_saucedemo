import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SelectMenuPage extends BasePage {
  readonly selectOneDropdown: Locator;
  readonly oldStyleSelectMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.selectOneDropdown = page.locator("#selectOne");
    this.oldStyleSelectMenu = page.locator("#oldSelectMenu");
  }

  async goto(): Promise<void> {
    await this.navigateTo("/select-menu");
  }

  async chooseSelectOneOption(optionText: string): Promise<void> {
    await this.selectOneDropdown.click();
    await this.page.getByText(optionText, { exact: true }).click();
  }

  async chooseOldStyleOptionByLabel(label: string): Promise<void> {
    await this.oldStyleSelectMenu.selectOption({ label });
  }
}
