import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.6 - Web Table", () => {
  test.beforeEach(async ({ webTablesPage }) => {
    await webTablesPage.goto();
  });

  test("counts rows, reads cell data, searches, and edits a scoped row", async ({
    webTablesPage,
  }) => {
    await test.step("Verify initial table row count is 3", async () => {
      await expect(webTablesPage.tableRows).toHaveCount(3);
    });

    await test.step('Verify row 0, column 0 reads "Cierra"', async () => {
      await expect(webTablesPage.getCell(0, 0)).toHaveText("Cierra");
    });

    await test.step('Search "Kierra", open Edit modal, and verify pre-filled first name', async () => {
      await webTablesPage.search("Kierra");
      await webTablesPage.openEditForRow("Kierra");
      await expect(webTablesPage.firstNameInput).toHaveValue("Kierra");
    });
  });

  test("Stretch Goal: deletes a row and verifies row count drops to 2", async ({
    webTablesPage,
  }) => {
    await test.step("Delete Alden row and assert remaining count is 2", async () => {
      await webTablesPage.deleteRowByText("Alden");
      await expect(webTablesPage.tableRows).toHaveCount(2);
    });
  });
});
