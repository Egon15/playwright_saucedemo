import { test, expect } from "../../fixtures/e2e/e2e.fixtures";
import {
  buildUniqueParaBankUser,
  PARABANK_MESSAGES,
} from "../../test-data/e2e/parabank.data";

test.describe("Day 4: ParaBank Registration", () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.open();
  });

  test("registers a new user with a unique username (happy path)", async ({
    registerPage,
  }) => {
    const user = buildUniqueParaBankUser();

    await test.step("Submit registration form with unique credentials", async () => {
      await registerPage.register(user);
    });

    await test.step("Verify account creation confirmation", async () => {
      await expect(registerPage.welcomeHeading).toContainText(
        `Welcome ${user.username}`,
        { timeout: 15_000 },
      );
      await expect(registerPage.successMessage).toHaveText(
        PARABANK_MESSAGES.registrationSuccess,
      );
    });
  });

  test("shows mismatch error when passwords do not match (negative)", async ({
    registerPage,
  }) => {
    const mismatchedUser = buildUniqueParaBankUser({
      password: "Password123!",
      confirmPassword: "DifferentPassword456!",
    });

    await test.step("Submit registration form with mismatched passwords", async () => {
      await registerPage.register(mismatchedUser);
    });

    await test.step("Assert password mismatch validation error", async () => {
      await expect(registerPage.confirmPasswordError).toBeVisible();
      await expect(registerPage.confirmPasswordError).toHaveText(
        PARABANK_MESSAGES.passwordMismatchError,
      );
    });
  });
});
