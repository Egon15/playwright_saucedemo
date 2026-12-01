import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.2 - Alerts, Confirm & Prompt", () => {
  test.beforeEach(async ({ alertsPage }) => {
    await alertsPage.goto();
  });

  test("handles native alert, confirm (accept & dismiss), and prompt dialogs", async ({
    alertsPage,
  }) => {
    await test.step("Accept simple alert dialog", async () => {
      const message = await alertsPage.triggerAndAcceptAlert();
      expect(message).toBe("You clicked a button");
    });

    await test.step("Accept confirm dialog and verify Ok result", async () => {
      await alertsPage.triggerConfirm("accept");
      await expect(alertsPage.confirmResult).toHaveText("You selected Ok");
    });

    await test.step("Dismiss confirm dialog and verify Cancel result", async () => {
      await alertsPage.triggerConfirm("dismiss");
      await expect(alertsPage.confirmResult).toHaveText("You selected Cancel");
    });

    await test.step('Accept prompt dialog with "Aarav" and verify result', async () => {
      await alertsPage.triggerPromptAndAccept("Aarav");
      await expect(alertsPage.promptResult).toHaveText("You entered Aarav");
    });
  });

  test("Stretch Goal: pauses 3s inside alert handler for headed visual inspection", async ({
    alertsPage,
  }) => {
    await test.step("Pause inside dialog callback (visual demo only; run with --headed)", async () => {
      const message = await alertsPage.triggerAndAcceptAlert(async () => {
        // Deliberate visual inspection delay inside handler (never used for synchronization).
        await new Promise((resolve) => setTimeout(resolve, 3_000));
      });
      expect(message).toBe("You clicked a button");
    });
  });
});
