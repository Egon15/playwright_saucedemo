import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ExpandTestingUploadPage extends BasePage {
  readonly url = "https://practice.expandtesting.com/upload";

  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedHeading: Locator;
  readonly uploadedFilesAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.fileInput = page.locator('input[type="file"]');
    this.uploadButton = page.getByRole("button", { name: "Upload" });
    this.uploadedHeading = page.getByRole("heading", {
      name: "File Uploaded!",
    });
    this.uploadedFilesAlert = page.getByRole("alert");
  }

  async open(): Promise<void> {
    await this.goto(this.url);
  }

  async uploadBuffer(
    fileName: string,
    content: string | Buffer,
    mimeType = "text/plain",
  ): Promise<void> {
    await this.fileInput.setInputFiles({
      name: fileName,
      mimeType,
      buffer: Buffer.isBuffer(content)
        ? content
        : Buffer.from(content, "utf-8"),
    });
    await this.uploadButton.click();
  }

  uploadedFileText(fileName: string): Locator {
    return this.page.getByText(fileName, { exact: true });
  }
}
