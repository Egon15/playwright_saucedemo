import { Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";
import {
  PARABANK_URLS,
  ParaBankRegistrationData,
} from "../../../test-data/e2e/parabank.data";

export class RegisterPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly ssnInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly welcomeHeading: Locator;
  readonly successMessage: Locator;
  readonly confirmPasswordError: Locator;

  constructor(page: Page) {
    super(page);
    // ParaBank form inputs are inside table rows keyed by label text
    this.firstNameInput = page
      .locator("tr", { hasText: "First Name:" })
      .getByRole("textbox");
    this.lastNameInput = page
      .locator("tr", { hasText: "Last Name:" })
      .getByRole("textbox");
    this.addressInput = page
      .locator("tr", { hasText: "Address:" })
      .getByRole("textbox");
    this.cityInput = page
      .locator("tr", { hasText: "City:" })
      .getByRole("textbox");
    this.stateInput = page
      .locator("tr", { hasText: "State:" })
      .getByRole("textbox");
    this.zipCodeInput = page
      .locator("tr", { hasText: "Zip Code:" })
      .getByRole("textbox");
    this.phoneInput = page
      .locator("tr", { hasText: "Phone #:" })
      .getByRole("textbox");
    this.ssnInput = page
      .locator("tr", { hasText: "SSN:" })
      .getByRole("textbox");
    this.usernameInput = page
      .locator("tr", { hasText: "Username:" })
      .getByRole("textbox");
    this.passwordInput = page
      .getByRole("row", { name: "Password:" })
      .getByRole("textbox");

    this.confirmPasswordInput = page
      .getByRole("row", { name: "Confirm:" })
      .getByRole("textbox");

    this.registerButton = page.getByRole("button", { name: "Register" });
    this.welcomeHeading = page.getByRole("heading", { level: 1 });
    this.successMessage = page.getByText(
      "Your account was created successfully. You are now logged in.",
    );
    this.confirmPasswordError = page.getByText("Passwords did not match.");
  }

  async open(): Promise<void> {
    await this.navigateTo(PARABANK_URLS.register);
  }

  async register(data: ParaBankRegistrationData): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.addressInput.fill(data.address);
    await this.cityInput.fill(data.city);
    await this.stateInput.fill(data.state);
    await this.zipCodeInput.fill(data.zipCode);
    await this.phoneInput.fill(data.phone);
    await this.ssnInput.fill(data.ssn);
    await this.usernameInput.fill(data.username);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.confirmPassword);
    await this.registerButton.click();
  }
}
