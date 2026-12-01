import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.7 - Date Picker", () => {
  test.beforeEach(async ({ datePickerPage }) => {
    await datePickerPage.goto();
  });

  test("sets date by typing and by driving the calendar popup", async ({
    datePickerPage,
  }, testInfo) => {
    testInfo.annotations.push({
      type: "Stretch Goal - Date Formats",
      description:
        'DemoQA react-datepicker expects US format mm/dd/yyyy (e.g., 09/24/2025). A native HTML <input type="date"> requires ISO 8601 format yyyy-mm-dd (e.g., 2025-09-24).',
    });

    await test.step('Type "09/24/2025" directly and press Enter', async () => {
      await datePickerPage.setDateByTyping("09/24/2025");
      await expect(datePickerPage.dateInput).toHaveValue("09/24/2025");
    });

    await test.step("Reopen calendar, choose July 15, 2026 via selects & day grid", async () => {
      await datePickerPage.selectDateFromCalendar("July", "2026", "15");
      await expect(datePickerPage.dateInput).toHaveValue("07/15/2026");
    });
  });
});
