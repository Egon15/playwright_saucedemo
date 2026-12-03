import { test, expect } from "../../fixtures/e2e/e2e.fixtures";
import { SAUCEDEMO_USERS } from "../../test-data/e2e/saucedemo.data";

test("Day 4: Three corrected lines from the fix-the-bug drill", async ({
  loginPage,
  inventoryPage,
}) => {
  await loginPage.open();

  await loginPage.login(SAUCEDEMO_USERS.standard);

  await expect(inventoryPage.pageTitle).toHaveText("Products");
});
