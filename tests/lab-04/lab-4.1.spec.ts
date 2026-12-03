import { randomUUID } from "node:crypto";
import { expect, test } from "../../fixtures/lab-04/lab-04.fixtures";

test.describe("LAB 4.1 - Register a new user", () => {
  test("registers a unique user and verifies confirmation + welcome line", async ({
    paraBankRegisterPage,
  }, testInfo) => {
    const uniqueUsername = `trainee_${testInfo.parallelIndex}_${randomUUID().slice(0, 8)}`;

    await test.step("Navigate to ParaBank registration page", async () => {
      await paraBankRegisterPage.open();
    });

    await test.step("Fill all registration fields with a unique username", async () => {
      await paraBankRegisterPage.fillRegistrationForm({
        firstName: "Playwright",
        lastName: "Trainee",
        address: "123 Automation Way",
        city: "Testville",
        state: "CA",
        zipCode: "90210",
        phone: "555-0199",
        ssn: "123-45-6789",
        username: uniqueUsername,
        password: "Password123!",
      });
    });

    await test.step("Submit registration form", async () => {
      await paraBankRegisterPage.submit();
    });

    await test.step("Assert account creation success message is visible", async () => {
      await expect(paraBankRegisterPage.successMessage).toBeVisible();
    });

    await test.step("Stretch goal: Assert welcome line contains the new username", async () => {
      await expect(paraBankRegisterPage.welcomeHeading).toContainText(
        uniqueUsername,
      );
    });
  });
});
