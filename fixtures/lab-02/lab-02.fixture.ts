import { test as base, expect } from "@playwright/test";
import { ParaBankHomePage } from "../../pages/lab-02/ParaBankHomePage";

type Lab02Fixtures = {
  paraBankHomePage: ParaBankHomePage;
};

export const test = base.extend<Lab02Fixtures>({
  paraBankHomePage: async ({ page }, use) => {
    const paraBankHomePage = new ParaBankHomePage(page);
    await use(paraBankHomePage);
  },
});

export { expect };
