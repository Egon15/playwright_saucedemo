import { test as base } from "@playwright/test";
import { ExpandTestingUploadPage } from "../../pages/lab-04/ExpandTestingUploadPage";
import { ParaBankRegisterPage } from "../../pages/lab-04/ParaBankRegisterPage";
import { SauceDemoInventoryPage } from "../../pages/lab-04/SauceDemoInventoryPage";

type Lab02Fixtures = {
  paraBankRegisterPage: ParaBankRegisterPage;
  sauceDemoInventoryPage: SauceDemoInventoryPage;
  expandTestingUploadPage: ExpandTestingUploadPage;
};

export const test = base.extend<Lab02Fixtures>({
  paraBankRegisterPage: async ({ page }, use) => {
    await use(new ParaBankRegisterPage(page));
  },
  sauceDemoInventoryPage: async ({ page }, use) => {
    await use(new SauceDemoInventoryPage(page));
  },
  expandTestingUploadPage: async ({ page }, use) => {
    await use(new ExpandTestingUploadPage(page));
  },
});

export { expect } from "@playwright/test";
