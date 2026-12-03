import { test, expect } from "../../fixtures/e2e/e2e.fixtures";
import {
  SAUCEDEMO_CHECKOUT,
  SAUCEDEMO_MESSAGES,
  SAUCEDEMO_PRODUCTS,
  SAUCEDEMO_USERS,
} from "../../test-data/e2e/saucedemo.data";

test("Day 1 & Final Framework: SauceDemo full E2E order flow", async ({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  const selectedProducts = [
    SAUCEDEMO_PRODUCTS.backpack,
    SAUCEDEMO_PRODUCTS.bikeLight,
  ];

  await test.step("Login with standard user", async () => {
    await loginPage.open();
    await loginPage.login(SAUCEDEMO_USERS.standard);
    await expect(inventoryPage.pageTitle).toHaveText("Products");
  });

  await test.step("Add two products to the cart", async () => {
    await inventoryPage.addProductsToCart(selectedProducts);
    await expect(inventoryPage.cartBadge).toHaveText("2");
  });

  await test.step("Verify products in cart and proceed to checkout", async () => {
    await inventoryPage.openCart();
    for (const product of selectedProducts) {
      await expect(cartPage.getCartItemByName(product)).toBeVisible();
    }
    await cartPage.proceedToCheckout();
  });

  await test.step("Complete checkout and verify order confirmation", async () => {
    await checkoutPage.fillCustomerInfo(SAUCEDEMO_CHECKOUT);
    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText(
      SAUCEDEMO_MESSAGES.orderCompleteHeader,
    );
  });
});
