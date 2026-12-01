import {
  test,
  expect,
  SAUCE_DEMO_CREDENTIALS,
} from "../../fixtures/lab-03/sauceDemo.fixture";

test.describe("LAB 3.1: Login Using Stable Locators", () => {
  test("should log in with placeholder and role locators and load inventory", async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await test.step("Navigate to SauceDemo login page", async () => {
      await loginPage.goto();
    });

    await test.step("Fill credentials via getByPlaceholder and submit via getByRole", async () => {
      await loginPage.login(
        SAUCE_DEMO_CREDENTIALS.username,
        SAUCE_DEMO_CREDENTIALS.password,
      );
    });

    await test.step("Verify URL contains /inventory and inventory page renders", async () => {
      await expect(page).toHaveURL(/\/inventory/);
      await expect(inventoryPage.pageTitle).toBeVisible();
    });
  });

  test('Stretch Goal: compare getByRole("textbox") vs getByPlaceholder() for password input', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();

    await test.step("Verify HTML-AAM role behavior for textbox vs password inputs", async () => {
      const textboxes = page.getByRole("textbox");
      await expect(textboxes).toHaveCount(2);

      await expect(
        page.getByRole("textbox", { name: "Username" }),
      ).toBeVisible();

      await expect(page.getByPlaceholder("Password")).toBeVisible();
    });

    await test.step('Demonstrate why getByPlaceholder("Password") is clearer and required here', async () => {
      await expect(loginPage.passwordInput).toBeVisible();
      await loginPage.passwordInput.fill(SAUCE_DEMO_CREDENTIALS.password);
      await expect(loginPage.passwordInput).toHaveValue(
        SAUCE_DEMO_CREDENTIALS.password,
      );
    });
  });
});
