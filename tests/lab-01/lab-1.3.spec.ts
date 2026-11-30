import { test, expect } from "../../fixtures/lab-01/lab-01.fixtures";

test.describe("Lab 1.3 - Assert Visible Text", () => {
  test("verifies the Example Domain paragraph is visible", async ({
    exampleDomainPage,
  }) => {
    await exampleDomainPage.goto();

    await expect(exampleDomainPage.pagePara).toBeVisible();

    await expect(exampleDomainPage.pagePara).toHaveText(
      "This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.",
    );
  });
});
