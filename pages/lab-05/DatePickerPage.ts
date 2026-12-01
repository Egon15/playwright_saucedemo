import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DatePickerPage extends BasePage {
  readonly dateInput: Locator;
  readonly monthSelect: Locator;
  readonly yearSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.dateInput = page.locator("#datePickerMonthYearInput");
    this.monthSelect = page.locator(".react-datepicker__month-select");
    this.yearSelect = page.locator(".react-datepicker__year-select");
  }

  async goto(): Promise<void> {
    await this.navigateTo("/date-picker");
  }

  async setDateByTyping(mmddyyyy: string): Promise<void> {
    await this.dateInput.click();
    await this.dateInput.fill(mmddyyyy);
    await this.dateInput.press("Enter");
  }

  async selectDateFromCalendar(
    monthLabel: string,
    year: string,
    day: string,
  ): Promise<void> {
    await this.dateInput.click();
    await this.monthSelect.selectOption({ label: monthLabel });
    await this.yearSelect.selectOption(year);

    await this.page
      .locator(
        ".react-datepicker__day:not(.react-datepicker__day--outside-month)",
      )
      .getByText(day, { exact: true })
      .click();
  }
}
