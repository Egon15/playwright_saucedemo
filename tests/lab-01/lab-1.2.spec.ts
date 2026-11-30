import { test, expect } from "../../fixtures/lab-01/lab-01.fixtures";

test.describe("Lab 1.2 - First Test", () => {
  test("navigates to Playwright website and verifies page title", async ({
    page,
    playwrightHomePage,
  }) => {
    await test.step("Navigate to https://playwright.dev", async () => {
      await playwrightHomePage.goto();
    });

    await test.step("Verify the page title matches Playwright", async () => {
      await expect(page).toHaveTitle(/Playwright/);
    });
  });

  test('Stretch Goal: verifies the "Get started" link is visible', async ({
    playwrightHomePage,
  }) => {
    await test.step("Navigate to https://playwright.dev", async () => {
      await playwrightHomePage.goto();
    });

    await test.step('Assert "Get started" link visibility', async () => {
      await expect(playwrightHomePage.getStartedLink).toBeVisible();
    });
  });
});
