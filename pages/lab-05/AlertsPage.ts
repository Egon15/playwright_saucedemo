import { type Dialog, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AlertsPage extends BasePage {
  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly confirmResult: Locator;
  readonly promptButton: Locator;
  readonly promptResult: Locator;

  constructor(page: Page) {
    super(page);
    this.alertButton = page.locator("#alertButton");
    this.confirmButton = page.locator("#confirmButton");
    this.confirmResult = page.locator("#confirmResult");
    this.promptButton = page.locator("#promtButton");
    this.promptResult = page.locator("#promptResult");
  }

  async goto(): Promise<void> {
    await this.navigateTo("/alerts");
  }

  async triggerAndAcceptAlert(
    onBeforeAccept?: (dialog: Dialog) => Promise<void>,
  ): Promise<string> {
    const dialogHandled = new Promise<string>((resolve, reject) => {
      this.page.once("dialog", async (dialog) => {
        try {
          const message = dialog.message();
          if (onBeforeAccept) {
            await onBeforeAccept(dialog);
          }
          await dialog.accept();
          resolve(message);
        } catch (error) {
          reject(error);
        }
      });
    });

    const [dialogMessage] = await Promise.all([
      dialogHandled,
      this.alertButton.click(),
    ]);

    return dialogMessage;
  }

  async triggerConfirm(action: "accept" | "dismiss"): Promise<void> {
    this.page.once("dialog", async (dialog) => {
      if (action === "accept") {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });

    await this.confirmButton.click();
  }

  async triggerPromptAndAccept(inputText: string): Promise<void> {
    this.page.once("dialog", async (dialog) => {
      await dialog.accept(inputText);
    });

    await this.promptButton.click();
  }
}
