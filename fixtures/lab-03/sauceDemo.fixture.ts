import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../../pages/lab-03/LoginPage";
import { InventoryPage } from "../../pages/lab-03/InventoryPage";

export const SAUCE_DEMO_CREDENTIALS = {
  username: "standard_user",
  password: "secret_sauce",
} as const;

type SauceDemoFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  authenticatedInventoryPage: InventoryPage;
};

export const test = base.extend<SauceDemoFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  authenticatedInventoryPage: async (
    { page, loginPage, inventoryPage },
    use,
  ) => {
    await loginPage.goto();
    await loginPage.login(
      SAUCE_DEMO_CREDENTIALS.username,
      SAUCE_DEMO_CREDENTIALS.password,
    );
    await expect(page).toHaveURL(/\/inventory/);
    await use(inventoryPage);
  },
});

export { expect };
