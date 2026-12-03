import { test as base } from "@playwright/test";
import { InventoryPage } from "../../pages/e2e/saucedemo/InventoryPage";
import { CartPage } from "../../pages/e2e/saucedemo/CartPage";
import { CheckoutPage } from "../../pages/e2e/saucedemo/CheckoutPage";
import { RegisterPage } from "../../pages/e2e/parabank/RegisterPage";
import { LoginPage } from "../../pages/e2e/saucedemo/LoginPage";

type Lab02Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  registerPage: RegisterPage;
};

export const test = base.extend<Lab02Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
});

export { expect } from "@playwright/test";
