import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.5 - Radio Buttons", () => {
  test.beforeEach(async ({ radioButtonPage }) => {
    await radioButtonPage.goto();
  });

  test("verifies radio group mutual exclusivity and disabled state", async ({
    radioButtonPage,
  }, testInfo) => {
    testInfo.annotations.push({
      type: "Stretch Goal - Why Click <label>?",
      description:
        'Custom Bootstrap radios visually hide the native <input type="radio"> (opacity: 0 / overlapped by label ::before). Playwright actionability checks reject clicks on obscured inputs; clicking the associated <label> mirrors real user clicks and triggers the linked input.',
    });

    await test.step('Select "Yes" via its label and verify state', async () => {
      await radioButtonPage.selectYes();
      await expect(radioButtonPage.yesRadio).toBeChecked();
      await expect(radioButtonPage.resultText).toHaveText("Yes");
    });

    await test.step('Select "Impressive" and verify "Yes" is unchecked', async () => {
      await radioButtonPage.selectImpressive();
      await expect(radioButtonPage.impressiveRadio).toBeChecked();
      await expect(radioButtonPage.yesRadio).not.toBeChecked();
      await expect(radioButtonPage.resultText).toHaveText("Impressive");
    });

    await test.step('Verify "No" radio button is disabled', async () => {
      await expect(radioButtonPage.noRadio).toBeDisabled();
    });
  });
});
