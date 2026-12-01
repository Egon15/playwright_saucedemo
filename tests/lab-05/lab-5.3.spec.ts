import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.3 - Custom Dropdown & Native Select", () => {
  test.beforeEach(async ({ selectMenuPage }) => {
    await selectMenuPage.goto();
  });

  test('selects "Prof." from react-select custom dropdown', async ({
    selectMenuPage,
  }) => {
    await test.step('Open #selectOne and click "Prof."', async () => {
      await selectMenuPage.chooseSelectOneOption("Prof.");
    });

    await test.step("Verify #selectOne reflects the selected option", async () => {
      await expect(selectMenuPage.selectOneDropdown).toContainText("Prof.");
    });
  });

  test('Stretch Goal: drives native <select id="oldSelectMenu"> using selectOption', async ({
    selectMenuPage,
  }) => {
    await test.step('Select "Purple" on native select element', async () => {
      await selectMenuPage.chooseOldStyleOptionByLabel("Purple");
    });

    await test.step('Verify selected option value ("4" maps to Purple)', async () => {
      await expect(selectMenuPage.oldStyleSelectMenu).toHaveValue("4");
    });
  });
});
