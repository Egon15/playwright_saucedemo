export interface SauceUser {
  readonly username: string;
  readonly password: string;
}

export interface CheckoutInfo {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

export const SAUCEDEMO_URLS = {
  base: "https://www.saucedemo.com",
} as const;

export const SAUCEDEMO_USERS: Record<"standard", SauceUser> = {
  standard: {
    username:
      (
        globalThis as typeof globalThis & {
          process?: { env?: Record<string, string | undefined> };
        }
      ).process?.env?.SAUCE_USERNAME ?? "standard_user",
    password:
      (
        globalThis as typeof globalThis & {
          process?: { env?: Record<string, string | undefined> };
        }
      ).process?.env?.SAUCE_PASSWORD ?? "secret_sauce",
  },
};

export const SAUCEDEMO_PRODUCTS = {
  backpack: "Sauce Labs Backpack",
  bikeLight: "Sauce Labs Bike Light",
  boltTShirt: "Sauce Labs Bolt T-Shirt",
} as const;

export const SAUCEDEMO_CHECKOUT: CheckoutInfo = {
  firstName: "Alex",
  lastName: "Rivera",
  postalCode: "94107",
};

export const SAUCEDEMO_MESSAGES = {
  orderCompleteHeader: "Thank you for your order!",
} as const;
