import { test, expect } from "../../fixtures/lab-03/sauceDemo.fixture";

test.describe("LAB 3.3: Break It and Fix It (Strict Mode)", () => {
  test("should fail with a strict mode violation when clicking ambiguous Add to cart locator", async ({
    authenticatedInventoryPage,
  }) => {
    await test.step("Verify strict mode rejects locator resolving to 6 elements", async () => {
      await expect(
        authenticatedInventoryPage.allAddToCartButtons.click(),
      ).rejects.toThrow(/strict mode violation.*resolved to 6 elements/i);
    });
  });

  test("should fix strict mode violation using filter({ hasText })", async ({
    authenticatedInventoryPage,
  }) => {
    await test.step("Scope Add to cart button to Sauce Labs Backpack card", async () => {
      await authenticatedInventoryPage.addProductToCart("Sauce Labs Backpack");
    });

    await test.step("Verify product was added to cart", async () => {
      await expect(authenticatedInventoryPage.cartBadge).toHaveText("1");
    });
  });

  test("should fix strict mode violation using nth(0)", async ({
    authenticatedInventoryPage,
  }) => {
    await test.step("Click the first matching Add to cart button via nth(0)", async () => {
      await authenticatedInventoryPage.addFirstProductToCart();
    });

    await test.step("Verify product was added to cart", async () => {
      await expect(authenticatedInventoryPage.cartBadge).toHaveText("1");
    });
  });

  test("Stretch Goal: replace CSS locators with Role and Text locators", async ({
    page,
    authenticatedInventoryPage,
  }) => {
    await test.step("Compare CSS vs Text locator for page heading and product name", async () => {
      const headingByText = page.getByText("Products", { exact: true });
      await expect(headingByText).toBeVisible();

      const backpackTitle = page.getByText("Sauce Labs Backpack", {
        exact: true,
      });
      await expect(backpackTitle).toBeVisible();
    });

    await test.step("Compare CSS vs Role locator for interactive actions", async () => {
      const backpackAddButton = authenticatedInventoryPage
        .getProductCard("Sauce Labs Backpack")
        .getByRole("button", { name: "Add to cart" });

      await backpackAddButton.click();

      const backpackRemoveButton = authenticatedInventoryPage
        .getProductCard("Sauce Labs Backpack")
        .getByRole("button", { name: "Remove" });
      await expect(backpackRemoveButton).toBeVisible();
    });
  });
});
