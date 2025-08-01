import { test, expect } from '@playwright/test';
import { ai } from '@zerostep/playwright';

test('Add product without error message', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'This test only runs on Chrome');

  const aiArg = { page, test };

  await page.goto('http://localhost:4200/#/');
  await page.locator('[data-test="product-1"]').click();
  await page.locator('[data-test="add-to-cart"]').click();

  await page.waitForTimeout(200);
  const result = await ai('No error message is displayed', aiArg);
  expect(result).toBeTruthy();
});
