import { test } from "../../fixtures/capstone/capstone.fixture";
import {
  DATA_DRIVEN_STUDENTS,
  PRIMARY_STUDENT,
} from "../../test-data/capstone/student_data";

test.describe("LAB C.1 - DemoQA Practice Form Capstone", () => {
  test.beforeEach(async ({ practiceFormPage }) => {
    await practiceFormPage.goto();
  });

  test("fills every control type, submits, and verifies all confirmation modal rows", async ({
    practiceFormPage,
    submissionModal,
  }) => {
    const student = PRIMARY_STUDENT;

    await test.step("Fill basic student contact details and gender", async () => {
      await practiceFormPage.fillBasicDetails(
        student.firstName,
        student.lastName,
        student.email,
        student.mobile,
      );
      await practiceFormPage.selectGender(student.gender);
    });

    await test.step("Set Date of Birth via the calendar widget", async () => {
      await practiceFormPage.setDateOfBirth(student.dateOfBirth);
    });

    await test.step("Select Subjects from react-select autocomplete", async () => {
      await practiceFormPage.addSubjects(student.subjects);
    });

    await test.step("Tick Hobbies, upload Picture, and enter Current Address", async () => {
      await practiceFormPage.selectHobbies(student.hobbies);
      await practiceFormPage.uploadPicture(student.picture);
      await practiceFormPage.fillCurrentAddress(student.currentAddress);
    });

    await test.step("Select State and City dropdowns and submit form", async () => {
      await practiceFormPage.selectStateAndCity(student.state, student.city);
      await practiceFormPage.submit();
    });

    await test.step("Verify confirmation modal echoes every submitted field", async () => {
      await submissionModal.expectStudentData(student);
    });
  });

  test.describe("Stretch Goal - Data-Driven Submissions", () => {
    for (const student of DATA_DRIVEN_STUDENTS) {
      test(`submits and verifies form for ${student.firstName} ${student.lastName} (${student.state} - ${student.city})`, async ({
        practiceFormPage,
        submissionModal,
      }) => {
        await test.step("Populate and submit form from dataset object", async () => {
          await practiceFormPage.fillEntireForm(student);
          await practiceFormPage.submit();
        });

        await test.step("Assert every modal row matches the dataset object", async () => {
          await submissionModal.expectStudentData(student);
        });
      });
    }
  });
});
