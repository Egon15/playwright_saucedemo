import { test, expect } from "../../fixtures/lab-03/sauceDemo.fixture";

test.describe("LAB 3.2: Filter and Add One Product", () => {
  test("should filter inventory items and add only Sauce Labs Backpack", async ({
    authenticatedInventoryPage,
  }) => {
    await test.step("Locate inventory_item cards, filter for Sauce Labs Backpack, and add to cart", async () => {
      await expect(authenticatedInventoryPage.inventoryItems).toHaveCount(6);
      await authenticatedInventoryPage.addProductToCart("Sauce Labs Backpack");
    });

    await test.step("Verify cart badge displays 1", async () => {
      await expect(authenticatedInventoryPage.cartBadge).toBeVisible();
      await expect(authenticatedInventoryPage.cartBadge).toHaveText("1");
    });
  });

  test("Stretch Goal: add a second product and verify cart badge displays 2", async ({
    authenticatedInventoryPage,
  }) => {
    await test.step("Add Sauce Labs Backpack and Sauce Labs Bike Light", async () => {
      await authenticatedInventoryPage.addProductToCart("Sauce Labs Backpack");
      await authenticatedInventoryPage.addProductToCart(
        "Sauce Labs Bike Light",
      );
    });

    await test.step("Verify cart badge updates to 2", async () => {
      await expect(authenticatedInventoryPage.cartBadge).toHaveText("2");
    });
  });
});
