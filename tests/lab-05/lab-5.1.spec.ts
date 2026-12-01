import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.1 - Frames & Nested Frames", () => {
  test("reads heading inside single iframe and proves DOM boundary isolation", async ({
    framesPage,
  }) => {
    await test.step("Navigate to /frames and assert text inside #frame1", async () => {
      await framesPage.gotoFrames();
      await expect(framesPage.frame1Heading).toHaveText(
        "This is a sample page",
      );
    });

    await test.step("Stretch Goal: Prove top-level page cannot see #sampleHeading without frameLocator", async () => {
      await expect(framesPage.topLevelSampleHeading).toHaveCount(0);
    });
  });

  test("reads text from parent iframe and chained child iframe", async ({
    framesPage,
  }) => {
    await test.step("Navigate to /nestedframes", async () => {
      await framesPage.gotoNestedFrames();
    });

    await test.step("Assert parent frame body text", async () => {
      await expect(framesPage.parentFrameBody).toContainText("Parent frame");
    });

    await test.step("Chain into child iframe and assert body text", async () => {
      await expect(framesPage.childFrameBody).toContainText("Child Iframe");
    });
  });
});
