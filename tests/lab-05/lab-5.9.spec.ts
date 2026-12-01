import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.9 - Dynamic UI", () => {
  test.beforeEach(async ({ dynamicPropertiesPage }) => {
    await dynamicPropertiesPage.goto();
  });

  test("waits for late-enabling, late-appearing, and random-ID elements without hard waits", async ({
    dynamicPropertiesPage,
  }) => {
    await test.step("Wait for #enableAfter (~5s) to become enabled, then click", async () => {
      await expect(dynamicPropertiesPage.enableAfterButton).toBeEnabled({
        timeout: 10_000,
      });
      await dynamicPropertiesPage.enableAfterButton.click();
    });

    await test.step("Wait for #visibleAfter (~5s) to appear", async () => {
      await expect(dynamicPropertiesPage.visibleAfterButton).toBeVisible({
        timeout: 10_000,
      });
    });

    await test.step("Locate random-ID paragraph resiliently by visible text", async () => {
      await expect(dynamicPropertiesPage.randomIdParagraph).toBeVisible();
    });
  });

  test("Stretch Goal: proves paragraph ID regenerates on reload while text locator stays green", async ({
    dynamicPropertiesPage,
  }) => {
    const idBeforeReload =
      await test.step("Capture initial random ID", async () => {
        await expect(dynamicPropertiesPage.randomIdParagraph).toBeVisible();
        return dynamicPropertiesPage.getRandomParagraphId();
      });

    const idAfterReload =
      await test.step("Reload page and capture regenerated ID", async () => {
        await dynamicPropertiesPage.reload();
        await expect(dynamicPropertiesPage.randomIdParagraph).toBeVisible();
        return dynamicPropertiesPage.getRandomParagraphId();
      });

    await test.step("Confirm ID changed across reloads", async () => {
      expect(idBeforeReload).toBeTruthy();
      expect(idAfterReload).toBeTruthy();
      expect(idAfterReload).not.toBe(idBeforeReload);
    });
  });
});
