import { test, expect } from '@playwright/test';

test('Auto-Retry Assertion', async ({ page }) => {
  await page.goto('https://example.com');

  const heading = page.locator('h1');

  await expect(heading).toBeVisible();
});