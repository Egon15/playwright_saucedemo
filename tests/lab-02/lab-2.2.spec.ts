import { test, expect } from "../../fixtures/lab-02/lab-02.fixture";

test.describe("Lab 2.2 - Annotations in Action", () => {
  test.beforeEach(async ({ paraBankHomePage }) => {
    await paraBankHomePage.goto();
  });

  test(
    "Verify page title contains ParaBank",
    { tag: ["@smoke"] },
    async ({ page }) => {
      await test.step("Assert page title matches /ParaBank/", async () => {
        await expect(page).toHaveTitle(/ParaBank/);
      });
    },
  );

  test.skip("Verify Username and Password fields are visible", async ({
    paraBankHomePage,
  }) => {
    await test.step("Assert Username and Password inputs are visible", async () => {
      await expect(paraBankHomePage.usernameInput).toBeVisible();
      await expect(paraBankHomePage.passwordInput).toBeVisible();
    });
  });

  test(
    "Click Register link with extended timeout",
    { tag: ["@smoke"] },
    async ({ page, paraBankHomePage }, testInfo) => {
      test.slow();

      await test.step(`Verify tripling of test timeout (current: ${testInfo.timeout}ms`, async () => {
        expect(testInfo.timeout).toBeGreaterThanOrEqual(90_000);
      });

      await test.step("Click Register link and verify /register URL", async () => {
        await paraBankHomePage.clickRegister();
        await expect(page).toHaveURL(/\/register/);
      });
    },
  );
});
