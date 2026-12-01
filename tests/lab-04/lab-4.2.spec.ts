import { expect, test } from "../../fixtures/lab-04/lab-04.fixtures";

test.describe("LAB 4.2 - Validation with soft assertions", () => {
  test("submitting an empty form surfaces every required-field error at once", async ({
    paraBankRegisterPage,
  }) => {
    await test.step("Open ParaBank registration page and submit empty form", async () => {
      await paraBankRegisterPage.open();
      await paraBankRegisterPage.submit();
    });

    await test.step("Verify all required-field errors using soft assertions", async () => {
      for (const expectedError of paraBankRegisterPage.requiredFieldErrors) {
        await expect
          .soft(
            paraBankRegisterPage.errorMessage(expectedError),
            `Expected error: "${expectedError}"`,
          )
          .toBeVisible();
      }
    });

    await test.step("Fail the test if any soft assertion recorded an error", async () => {
      expect(test.info().errors).toHaveLength(0);
    });
  });
});
