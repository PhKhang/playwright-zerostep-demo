import { test, expect } from "@playwright/test";
import { ai } from "@zerostep/playwright";
import testData from "./file-data.json";

test.describe("Filter Feature", () => {
  testData.forEach((data, index) => {
    test(`Test index ${index}`, async ({ page, browserName }) => {
      const aiArgs = { page, test };

      await page.goto("");

      await page
        .locator('[data-test="sort"]')
        .selectOption({ label: data.sort });

      for (const cat of data.categories) {
        await page.locator("label").getByText(cat, { exact: true }).check();
      }

      for (const brand of data.brands) {
        await page.locator("label").getByText(brand, { exact: true }).check();
      }
      
      await page.locator('[data-test="search-query"]').fill(data.search);
      
      await page.locator('[data-test="search-submit"]').click();

      await page.waitForTimeout(1000);
    });
  });
});
