import { type Download, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class UploadDownloadPage extends BasePage {
  readonly downloadButton: Locator;

  constructor(page: Page) {
    super(page);
    this.downloadButton = page.locator("#downloadButton");
  }

  async goto(): Promise<void> {
    await this.navigateTo("/upload-download");
  }

  async downloadSampleFile(): Promise<Download> {
    const [download] = await Promise.all([
      this.page.waitForEvent("download"),
      this.downloadButton.click(),
    ]);
    return download;
  }
}
