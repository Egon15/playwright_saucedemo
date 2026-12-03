import { test, expect } from "../../fixtures/e2e/e2e.fixtures";
import {
  SAUCEDEMO_PRODUCTS,
  SAUCEDEMO_USERS,
} from "../../test-data/e2e/saucedemo.data";

test.describe("Day 3: SauceDemo cart verification using Role & Test ID locators", () => {
  test("verifies two named products and cart badge count of 2", async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    const selectedProducts = [
      SAUCEDEMO_PRODUCTS.backpack,
      SAUCEDEMO_PRODUCTS.bikeLight,
    ];

    await test.step("Login to SauceDemo", async () => {
      await loginPage.open();
      await loginPage.login(SAUCEDEMO_USERS.standard);
      await expect(inventoryPage.pageTitle).toHaveText("Products");
    });

    await test.step("Add two named products and open cart", async () => {
      await inventoryPage.addProductsToCart(selectedProducts);
      await inventoryPage.openCart();
    });

    await test.step("Verify both product names are visible and badge shows 2", async () => {
      await expect(
        cartPage.getCartItemByName(selectedProducts[0]),
      ).toBeVisible();
      await expect(
        cartPage.getCartItemByName(selectedProducts[1]),
      ).toBeVisible();
      await expect(cartPage.cartBadge).toHaveText("2");
    });
  });
});
