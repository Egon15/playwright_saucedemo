import { test as base } from "@playwright/test";
import { ExampleDomainPage } from "../../pages/lab-01/ExampleDomainPage";
import { PlaywrightHomePage } from "../../pages/lab-01/PlaywrightHomePage";

type Lab01Fixtures = {
  playwrightHomePage: PlaywrightHomePage;
  exampleDomainPage: ExampleDomainPage;
};

export const test = base.extend<Lab01Fixtures>({
  playwrightHomePage: async ({ page }, use) => {
    await use(new PlaywrightHomePage(page));
  },
  exampleDomainPage: async ({ page }, use) => {
    await use(new ExampleDomainPage(page));
  },
});

export { expect } from "@playwright/test";
