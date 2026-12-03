import { expect, Locator, Page } from "@playwright/test";
import { Buffer } from "node:buffer";
import { BasePage } from "./BasePage";
import {
  DateOfBirth,
  Gender,
  Hobby,
  StudentFormData,
} from "../../test-data/capstone/student_data";

export class PracticeFormPage extends BasePage {
  static readonly URL = "https://demoqa.com/automation-practice-form";

  readonly formHeading: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly mobileInput: Locator;
  readonly dateOfBirthInput: Locator;
  readonly datePicker: Locator;
  readonly subjectsInput: Locator;
  readonly subjectsMenu: Locator;
  readonly pictureInput: Locator;
  readonly currentAddressInput: Locator;
  readonly stateDropdown: Locator;
  readonly cityDropdown: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);

    this.formHeading = page.getByRole("heading", { name: "Practice Form" });
    this.firstNameInput = page.getByPlaceholder("First Name");
    this.lastNameInput = page.getByPlaceholder("Last Name");
    this.emailInput = page.getByPlaceholder("name@example.com");
    this.mobileInput = page.getByPlaceholder("Mobile Number");

    this.dateOfBirthInput = page.locator("#dateOfBirthInput");
    this.datePicker = page.getByRole("dialog", { name: "Choose Date" });
    this.subjectsInput = page.locator("#subjectsInput");
    this.subjectsMenu = page.locator(".subjects-auto-complete__menu");

    this.pictureInput = page.getByRole("button", { name: "Choose File" });
    this.currentAddressInput = page.getByPlaceholder("Current Address");
    this.stateDropdown = page.locator("#state");
    this.cityDropdown = page.locator("#city");
    this.submitButton = page.getByRole("button", { name: "Submit" });
  }

  async goto(): Promise<void> {
    await this.blockAds();
    await this.navigateTo(PracticeFormPage.URL);
    await expect(this.formHeading).toBeVisible();
  }

  async fillBasicDetails(
    firstName: string,
    lastName: string,
    email: string,
    mobile: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.mobileInput.fill(mobile);
  }

  async selectGender(gender: Gender): Promise<void> {
    await this.page.getByText(gender, { exact: true }).click();
    await expect(
      this.page.getByRole("radio", { name: gender, exact: true }),
    ).toBeChecked();
  }

  // In setDateOfBirth():
  async setDateOfBirth({ day, month, year }: DateOfBirth): Promise<void> {
    await this.dateOfBirthInput.click();
    await expect(this.datePicker).toBeVisible();

    const monthSelect = this.datePicker.getByRole("combobox").nth(0);
    const yearSelect = this.datePicker.getByRole("combobox").nth(1);

    await monthSelect.selectOption({ label: month });
    await yearSelect.selectOption({ label: year });

    const dayCell = this.datePicker.getByRole("gridcell", {
      name: new RegExp(`${month} ${day}(st|nd|rd|th), ${year}`),
    });
    await dayCell.click();
    await expect(this.datePicker).toBeHidden();
  }

  async addSubjects(subjects: string[]): Promise<void> {
    for (const subject of subjects) {
      await this.subjectsInput.click();
      await this.subjectsInput.pressSequentially(subject, { delay: 40 });

      const option = this.subjectsMenu.getByText(subject, { exact: true });
      await expect(option).toBeVisible();
      await option.click();
    }
  }

  async selectHobbies(hobbies: Hobby[]): Promise<void> {
    for (const hobby of hobbies) {
      await this.page.getByText(hobby, { exact: true }).click();
      await expect(
        this.page.getByRole("checkbox", { name: hobby, exact: true }),
      ).toBeChecked();
    }
  }

  async uploadPicture(picture: StudentFormData["picture"]): Promise<void> {
    await this.pictureInput.setInputFiles({
      ...picture,
      buffer: Buffer.from(picture.buffer),
    });
  }

  async fillCurrentAddress(address: string): Promise<void> {
    await this.currentAddressInput.fill(address);
  }

  async selectStateAndCity(state: string, city: string): Promise<void> {
    await this.stateDropdown.scrollIntoViewIfNeeded();
    await this.stateDropdown.click();
    const stateOption = this.stateDropdown.getByText(state, { exact: true });
    await expect(stateOption).toBeVisible();
    await stateOption.click();

    await this.cityDropdown.click();
    const cityOption = this.cityDropdown.getByText(city, { exact: true });
    await expect(cityOption).toBeVisible();
    await cityOption.click();
  }

  async submit(): Promise<void> {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  async fillEntireForm(data: StudentFormData): Promise<void> {
    await this.fillBasicDetails(
      data.firstName,
      data.lastName,
      data.email,
      data.mobile,
    );
    await this.selectGender(data.gender);
    await this.setDateOfBirth(data.dateOfBirth);
    await this.addSubjects(data.subjects);
    await this.selectHobbies(data.hobbies);
    await this.uploadPicture(data.picture);
    await this.fillCurrentAddress(data.currentAddress);
    await this.selectStateAndCity(data.state, data.city);
  }
}
