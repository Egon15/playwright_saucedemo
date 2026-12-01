import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckboxTreePage extends BasePage {
  readonly firstTreeCheckbox: Locator;
  readonly resultPanel: Locator;

  constructor(page: Page) {
    super(page);
    this.firstTreeCheckbox = page.getByRole("checkbox", {
      name: "Select Home",
    });
    this.resultPanel = page.locator("#result");
  }

  async goto(): Promise<void> {
    await this.navigateTo("/checkbox");
  }

  private getTreeNode(nodeName: string): Locator {
    return this.page
      .getByRole("treeitem")
      .filter({ has: this.page.getByText(nodeName, { exact: true }) });
  }

  async checkRootHome(): Promise<void> {
    await this.firstTreeCheckbox.click();
  }

  async expandNode(nodeName: string): Promise<void> {
    const node = this.getTreeNode(nodeName);
    const closedSwitcher = node.locator(".rc-tree-switcher_close");
    const openSwitcher = node.locator(".rc-tree-switcher_open");

    await expect(async () => {
      if (await closedSwitcher.isVisible()) {
        await closedSwitcher.click();
      }
      await expect(openSwitcher).toBeVisible({ timeout: 2_000 });
    }).toPass();
  }

  async toggleNodeCheckbox(nodeName: string): Promise<void> {
    await this.page
      .getByRole("checkbox", { name: `Select ${nodeName}`, exact: true })
      .click();
  }
}
