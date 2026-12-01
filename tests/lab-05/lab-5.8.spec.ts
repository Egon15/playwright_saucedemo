import * as fs from "node:fs";
import * as path from "node:path";
import { expect, test } from "../../fixtures/lab-05/lab-05.fixtures";

test.describe("LAB 5.8 - File Download", () => {
  test.beforeEach(async ({ uploadDownloadPage }) => {
    await uploadDownloadPage.goto();
  });

  test("captures download, verifies filename, and saves to disk (Stretch Goal)", async ({
    uploadDownloadPage,
  }) => {
    const download =
      await test.step("Trigger download and await event concurrently", async () => {
        return uploadDownloadPage.downloadSampleFile();
      });

    await test.step('Verify suggestedFilename() is "sampleFile.jpeg"', async () => {
      expect(download.suggestedFilename()).toBe("sampleFile.jpeg");
    });

    await test.step("Stretch Goal: saveAs to downloads/ and verify file exists on disk", async () => {
      const downloadsDirectory = path.join(process.cwd(), "downloads");
      fs.mkdirSync(downloadsDirectory, { recursive: true });

      const targetPath = path.join(
        downloadsDirectory,
        download.suggestedFilename(),
      );
      await download.saveAs(targetPath);

      expect(fs.existsSync(targetPath)).toBe(true);
      expect(fs.statSync(targetPath).size).toBeGreaterThan(0);
    });
  });
});
