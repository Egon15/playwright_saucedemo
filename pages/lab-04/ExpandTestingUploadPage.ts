import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ExpandTestingUploadPage extends BasePage {
  readonly url = "https://practice.expandtesting.com/upload";

  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.fileInput = page.locator('input[type="file"]');
    this.uploadButton = page.getByRole("button", { name: "Upload" });
    this.uploadedHeading = page.getByRole("heading", {
      name: "File Uploaded!",
    });
  }

  async open(): Promise<void> {
    await this.goto(this.url);
  }

  async uploadBuffer(
    fileName: string,
    content: string,
    mimeType = "text/plain",
  ): Promise<void> {
    await this.fileInput.setInputFiles({
      name: fileName,
      mimeType,
      buffer: new TextEncoder().encode(content) as never,
    });
    await this.uploadButton.click();
  }

  uploadedFileText(fileName: string): Locator {
    return this.page.getByText(fileName, { exact: true });
  }
}
