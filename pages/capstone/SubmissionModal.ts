import { expect, Locator, Page } from "@playwright/test";
import {
  formatExpectedDob,
  StudentFormData,
} from "../../test-data/capstone/student_data";

export class SubmissionModal {
  readonly dialog: Locator;
  readonly title: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.dialog = page.getByRole("dialog");
    this.title = this.dialog.getByText("Thanks for submitting the form", {
      exact: true,
    });
    this.closeButton = this.dialog.getByRole("button", { name: "Close" });
  }

  getRowValue(label: string): Locator {
    return this.dialog
      .getByRole("row", { name: label })
      .getByRole("cell")
      .nth(1);
  }

  async expectVisible(): Promise<void> {
    await expect(this.dialog).toBeVisible();
    await expect(this.title).toBeVisible();
  }

  async expectStudentData(data: StudentFormData): Promise<void> {
    await this.expectVisible();

    const expectedRows: Record<string, string> = {
      "Student Name": `${data.firstName} ${data.lastName}`,
      "Student Email": data.email,
      Gender: data.gender,
      Mobile: data.mobile,
      "Date of Birth": formatExpectedDob(data.dateOfBirth),
      Subjects: data.subjects.join(", "),
      Hobbies: data.hobbies.join(", "),
      Picture: data.picture.name,
      Address: data.currentAddress,
      "State and City": `${data.state} ${data.city}`,
    };

    for (const [label, expectedValue] of Object.entries(expectedRows)) {
      await expect(
        this.getRowValue(label),
        `Modal row "${label}" should match submitted value`,
      ).toHaveText(expectedValue);
    }
  }

  async close(): Promise<void> {
    await expect(async () => {
      await this.closeButton.scrollIntoViewIfNeeded();
      await this.closeButton.click();
      await expect(this.dialog).toBeHidden({ timeout: 2_000 });
    }).toPass({ timeout: 15_000 });
  }
}
