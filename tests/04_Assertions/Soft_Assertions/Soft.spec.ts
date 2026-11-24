import { test, expect } from '@playwright/test';

test('Soft Assertion', async ({ page }) => {
  await page.goto('https://example.com');

  await expect.soft(page.locator('h1')).toBeVisible();

  await expect.soft(page.locator('h1')).toHaveText('Wrong Heading');

  console.log('Test execution continues');
});