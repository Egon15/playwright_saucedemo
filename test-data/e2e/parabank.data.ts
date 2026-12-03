export interface ParaBankRegistrationData {
  readonly firstName: string;
  readonly lastName: string;
  readonly address: string;
  readonly city: string;
  readonly state: string;
  readonly zipCode: string;
  readonly phone: string;
  readonly ssn: string;
  readonly username: string;
  readonly password: string;
  readonly confirmPassword: string;
}

export const PARABANK_URLS = {
  register: "https://parabank.parasoft.com/parabank/register.htm",
} as const;

export const PARABANK_MESSAGES = {
  registrationSuccess:
    "Your account was created successfully. You are now logged in.",
  passwordMismatchError: "Passwords did not match.",
} as const;

export function buildUniqueParaBankUser(
  overrides: Partial<ParaBankRegistrationData> = {},
): ParaBankRegistrationData {
  const uniqueSuffix = Date.now().toString().slice(-6);

  return {
    firstName: "Jordan",
    lastName: "Taylor",
    address: "742 Evergreen Terrace",
    city: "Springfield",
    state: "IL",
    zipCode: "62704",
    phone: "555-0199",
    ssn: "123-45-6789",
    username: `pb_${uniqueSuffix}`,
    password: "Password123!",
    confirmPassword: "Password123!",
    ...overrides,
  };
}
