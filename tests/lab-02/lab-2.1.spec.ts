import { test, expect } from "../../fixtures/lab-02/lab-02.fixture";
import { ParaBankHomePage } from "../../pages/lab-02/ParaBankHomePage";

test.describe("Lab 2.1 - ParaBank Home Page Independent Tests", () => {
  test.beforeEach(async ({ paraBankHomePage }) => {
    await paraBankHomePage.goto();
  });

  test("Test 1: Verify page title contains ParaBank", async ({ page }) => {
    await test.step("Assert page title matches /ParaBank/", async () => {
      await expect(page).toHaveTitle(/ParaBank/);
    });
  });

  test("Test 2: Verify Username and Password fields are visible", async ({
    paraBankHomePage,
  }) => {
    await test.step("Assert Username input is visible", async () => {
      await expect(paraBankHomePage.usernameInput).toBeVisible();
    });

    await test.step("Assert Passworrd input is visible", async () => {
      await expect(paraBankHomePage.passwordInput).toBeVisible();
    });
  });

  test("Test 3: Click Register link and verify URL contains /register", async ({
    page,
    paraBankHomePage,
  }) => {
    await test.step("Click the Register link", async () => {
      await paraBankHomePage.clickRegister();
    });

    await test.step("Assert URL navigates to the registration page", async () => {
      await expect(page).toHaveURL(/\/register/);
    });
  });
});
