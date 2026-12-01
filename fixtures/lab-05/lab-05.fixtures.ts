import { test as base } from "@playwright/test";
import { AlertsPage } from "../../pages/lab-05/AlertsPage";
import { CheckboxTreePage } from "../../pages/lab-05/CheckboxTreePage";
import { DatePickerPage } from "../../pages/lab-05/DatePickerPage";
import { DynamicPropertiesPage } from "../../pages/lab-05/DynamicPropertiesPage";
import { FramesPage } from "../../pages/lab-05/FramesPage";
import { RadioButtonPage } from "../../pages/lab-05/RadioButtonPage";
import { SelectMenuPage } from "../../pages/lab-05/SelectMenuPage";
import { UploadDownloadPage } from "../../pages/lab-05/UploadDownloadPage";
import { WebTablesPage } from "../../pages/lab-05/WebTablesPage";

type Lab02Fixtures = {
  framesPage: FramesPage;
  alertsPage: AlertsPage;
  selectMenuPage: SelectMenuPage;
  checkboxTreePage: CheckboxTreePage;
  radioButtonPage: RadioButtonPage;
  webTablesPage: WebTablesPage;
  datePickerPage: DatePickerPage;
  uploadDownloadPage: UploadDownloadPage;
  dynamicPropertiesPage: DynamicPropertiesPage;
};

export const test = base.extend<Lab02Fixtures>({
  framesPage: async ({ page }, use) => {
    await use(new FramesPage(page));
  },
  alertsPage: async ({ page }, use) => {
    await use(new AlertsPage(page));
  },
  selectMenuPage: async ({ page }, use) => {
    await use(new SelectMenuPage(page));
  },
  checkboxTreePage: async ({ page }, use) => {
    await use(new CheckboxTreePage(page));
  },
  radioButtonPage: async ({ page }, use) => {
    await use(new RadioButtonPage(page));
  },
  webTablesPage: async ({ page }, use) => {
    await use(new WebTablesPage(page));
  },
  datePickerPage: async ({ page }, use) => {
    await use(new DatePickerPage(page));
  },
  uploadDownloadPage: async ({ page }, use) => {
    await use(new UploadDownloadPage(page));
  },
  dynamicPropertiesPage: async ({ page }, use) => {
    await use(new DynamicPropertiesPage(page));
  },
});

export { expect } from "@playwright/test";
