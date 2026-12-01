import { type FrameLocator, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class FramesPage extends BasePage {
  readonly frame1: FrameLocator;
  readonly frame1Heading: Locator;
  readonly topLevelSampleHeading: Locator;

  readonly parentFrame: FrameLocator;
  readonly parentFrameBody: Locator;
  readonly childFrame: FrameLocator;
  readonly childFrameBody: Locator;

  constructor(page: Page) {
    super(page);
    this.frame1 = page.frameLocator("#frame1");
    this.frame1Heading = this.frame1.locator("#sampleHeading");
    this.topLevelSampleHeading = page.locator("#sampleHeading");

    this.parentFrame = page.frameLocator("#frame1");
    this.parentFrameBody = this.parentFrame.locator("body");
    this.childFrame = this.parentFrame.frameLocator("iframe");
    this.childFrameBody = this.childFrame.locator("body");
  }

  async gotoFrames(): Promise<void> {
    await this.navigateTo("/frames");
  }

  async gotoNestedFrames(): Promise<void> {
    await this.navigateTo("/nestedframes");
  }
}
