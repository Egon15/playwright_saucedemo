import { test, expect } from "../../fixtures/e2e/e2e.fixtures";
import {
  SAUCEDEMO_CHECKOUT,
  SAUCEDEMO_MESSAGES,
  SAUCEDEMO_PRODUCTS,
  SAUCEDEMO_USERS,
} from "../../test-data/e2e/saucedemo.data";

test.describe("Day 2: SauceDemo suite with hooks and fixme", () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(SAUCEDEMO_USERS.standard);
    await expect(inventoryPage.pageTitle).toHaveText("Products");
  });

  test("1. Adds two products and updates the cart badge", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addProductsToCart([
      SAUCEDEMO_PRODUCTS.backpack,
      SAUCEDEMO_PRODUCTS.bikeLight,
    ]);
    await expect(inventoryPage.cartBadge).toHaveText("2");
  });

  test("2. Displays added products in the cart", async ({
    inventoryPage,
    cartPage,
  }) => {
    const products = [
      SAUCEDEMO_PRODUCTS.backpack,
      SAUCEDEMO_PRODUCTS.boltTShirt,
    ];

    await inventoryPage.addProductsToCart(products);
    await inventoryPage.openCart();

    for (const product of products) {
      await expect(cartPage.getCartItemByName(product)).toBeVisible();
    }
  });

  test("3. Completes checkout and shows order confirmation", async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addProductsToCart([
      SAUCEDEMO_PRODUCTS.backpack,
      SAUCEDEMO_PRODUCTS.bikeLight,
    ]);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(SAUCEDEMO_CHECKOUT);
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader).toHaveText(
      SAUCEDEMO_MESSAGES.orderCompleteHeader,
    );
  });

  test.fixme("4. Applies promotional discount code at checkout", async () => {});
});
