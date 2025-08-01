import { test, expect } from "@playwright/test";
import { ai } from "@zerostep/playwright";

test("test", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "This test only runs on Chrome");

  const aiArg = { page, test };

  await page.goto("http://localhost:4200/#/");
  await page.locator('[data-test="product-1"]').click();
  await page.locator('[data-test="increase-quantity"]').click();
  await page.locator('[data-test="quantity"]').click();
  await page.locator('[data-test="quantity"]').fill("2");
  await page.locator('[data-test="add-to-cart"]').click();

  await page
    .getByRole("link", { name: "Pliers More information", exact: true })
    .click();
  await page.locator('[data-test="quantity"]').click();
  await page.locator('[data-test="quantity"]').fill("11");
  await page.locator('[data-test="add-to-cart"]').click();
  await page.locator('[data-test="nav-cart"]').click();

  const result = await ai("Count the total products", aiArg);
  console.log(result);
  expect(result).toBe("2");
});
