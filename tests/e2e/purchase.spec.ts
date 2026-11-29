import { test, expect } from "../../fixtures/base.fixture";
import { ENV } from "../../config/env.config";
import { parseCurrency } from "../../utils/price.helper";
import checkoutData from "../../test-data/checkout.data.json";

test.describe("SauceDemo End-to-End Purchase Flow", () => {
  for (const data of checkoutData) {
    test(`Simulation of item: ${data.productName}`, async ({
      loginPage,
      inventoryPage,
      checkoutPage,
    }) => {
      await loginPage.goto();
      await loginPage.login(ENV.username, ENV.password);

      await inventoryPage.addProductToCart(data.productName);
      await inventoryPage.goToCart();

      const { firstName, lastName, postalCode } = data.shippingInfo;
      await checkoutPage.proceedToCheckout(firstName, lastName, postalCode);

      const rawSubtotal = await checkoutPage.subtotalLabel.textContent();
      expect(parseCurrency(rawSubtotal)).toBe(data.expectedPrice);

      await checkoutPage.finishOrder();
      await expect(checkoutPage.confirmationHeader).toHaveText(
        "Thank you for your order!",
      );
    });
  }
});
