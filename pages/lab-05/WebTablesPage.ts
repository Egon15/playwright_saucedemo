import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class WebTablesPage extends BasePage {
  readonly tableRows: Locator;
  readonly searchBox: Locator;
  readonly firstNameInput: Locator;
  readonly closeModalButton: Locator;

  constructor(page: Page) {
    super(page);
    this.tableRows = page.locator(".web-tables-wrapper table tbody tr");
    this.searchBox = page.locator("#searchBox");
    this.firstNameInput = page.locator("#firstName");
    this.closeModalButton = page.getByRole("button", { name: "Close" });
  }

  async goto(): Promise<void> {
    await this.navigateTo("/webtables");
  }

  getCell(rowIndex: number, columnIndex: number): Locator {
    return this.tableRows.nth(rowIndex).locator("td").nth(columnIndex);
  }

  getRowByText(text: string): Locator {
    return this.tableRows.filter({ hasText: text });
  }

  async search(query: string): Promise<void> {
    await this.searchBox.fill(query);
  }

  async openEditForRow(rowText: string): Promise<void> {
    await this.getRowByText(rowText).locator('[title="Edit"]').click();
  }

  async deleteRowByText(rowText: string): Promise<void> {
    await this.getRowByText(rowText).locator('[title="Delete"]').click();
  }
}
