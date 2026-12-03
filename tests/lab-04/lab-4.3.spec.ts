import { expect, test } from "../../fixtures/lab-04/lab-04.fixtures";

test.describe("LAB 4.3 - Native dropdown + file upload", () => {
  test("selects sort options by label, value, and index on SauceDemo", async ({
    sauceDemoInventoryPage,
  }) => {
    await test.step("Log in to SauceDemo", async () => {
      await sauceDemoInventoryPage.openAndLogin(
        "standard_user",
        "secret_sauce",
      );
      await expect(sauceDemoInventoryPage.sortDropdown).toBeVisible();
    });

    await test.step("Select by label and assert value", async () => {
      await sauceDemoInventoryPage.sortByLabel("Price (high to low)");
      await expect(sauceDemoInventoryPage.sortDropdown).toHaveValue("hilo");
    });

    await test.step("Select by value and assert value", async () => {
      await sauceDemoInventoryPage.sortByValue("za");
      await expect(sauceDemoInventoryPage.sortDropdown).toHaveValue("za");
    });

    await test.step("Select by index and assert value", async () => {
      await sauceDemoInventoryPage.sortByIndex(2);
      await expect(sauceDemoInventoryPage.sortDropdown).toHaveValue("lohi");
    });
  });

  test("uploads an in-memory buffer and verifies echoed filename", async ({
    expandTestingUploadPage,
  }) => {
    const fileName = "lab-4.3-sample.txt";

    await test.step("Navigate to ExpandTesting upload page", async () => {
      await expandTestingUploadPage.open();
    });

    await test.step("Upload an in-memory file buffer", async () => {
      await expandTestingUploadPage.uploadBuffer(
        fileName,
        "Playwright in-memory upload test",
      );
    });

    await test.step("Assert uploaded confirmation and filename appear", async () => {
      await expect(expandTestingUploadPage.uploadedHeading).toBeVisible();
      await expect(expandTestingUploadPage.uploadedFilesAlert).toContainText(
        fileName,
      );
    });
  });

  test("Stretch goal: selectOption throws an error on a non-<select> element", async ({
    sauceDemoInventoryPage,
  }) => {
    await sauceDemoInventoryPage.openAndLogin("standard_user", "secret_sauce");

    await expect(
      sauceDemoInventoryPage.menuButton.selectOption("About", {
        timeout: 2000,
      }),
    ).rejects.toThrow(/Element is not a <select> element/i);
  });
});
