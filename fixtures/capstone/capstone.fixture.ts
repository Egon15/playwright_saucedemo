import { test as base } from "@playwright/test";
import { PracticeFormPage } from "../../pages/capstone/PracticeFormPage";
import { SubmissionModal } from "../../pages/capstone/SubmissionModal";

interface CapstoneFixtures {
  practiceFormPage: PracticeFormPage;
  submissionModal: SubmissionModal;
}

export const test = base.extend<CapstoneFixtures>({
  practiceFormPage: async ({ page }, use) => {
    await use(new PracticeFormPage(page));
  },
  submissionModal: async ({ page }, use) => {
    await use(new SubmissionModal(page));
  },
});

export { expect } from "@playwright/test";
