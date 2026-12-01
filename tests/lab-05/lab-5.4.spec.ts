import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.4 - Checkbox Tree", () => {
  test.beforeEach(async ({ checkboxTreePage }) => {
    await checkboxTreePage.goto();
  });

  test("cascades root selection and supports selective branch checking", async ({
    checkboxTreePage,
  }) => {
    await test.step('Check root "Home" checkbox and verify full cascade in #result', async () => {
      await checkboxTreePage.checkRootHome();
      await expect(checkboxTreePage.resultPanel).toContainText("home");
      await expect(checkboxTreePage.resultPanel).toContainText("desktop");
      await expect(checkboxTreePage.resultPanel).toContainText("documents");
      await expect(checkboxTreePage.resultPanel).toContainText("downloads");
    });

    await test.step('Reload, expand "Home", and check only "Desktop"', async () => {
      await checkboxTreePage.reload();
      await checkboxTreePage.expandNode("Home");
      await checkboxTreePage.toggleNodeCheckbox("Desktop");
    });

    await test.step("Verify #result contains desktop, notes, and commands only", async () => {
      await expect(checkboxTreePage.resultPanel).toContainText("desktop");
      await expect(checkboxTreePage.resultPanel).toContainText("notes");
      await expect(checkboxTreePage.resultPanel).toContainText("commands");
      await expect(checkboxTreePage.resultPanel).not.toContainText("documents");
    });
  });

  test('Stretch Goal: checks a single leaf ("Notes") without selecting siblings', async ({
    checkboxTreePage,
  }) => {
    await test.step('Expand Home -> Desktop and check "Notes"', async () => {
      await checkboxTreePage.expandNode("Home");
      await checkboxTreePage.expandNode("Desktop");
      await checkboxTreePage.toggleNodeCheckbox("Notes");
    });

    await test.step('Verify "notes" is selected and sibling "commands" is excluded', async () => {
      await expect(checkboxTreePage.resultPanel).toContainText("notes");
      await expect(checkboxTreePage.resultPanel).not.toContainText("commands");
    });
  });
});
