import { test, expect } from '@playwright/test';

test('Negating Assertion', async ({ page }) => {
  await page.goto('https://example.com');

  const errorMessage = page.locator('#error-message');

  await expect(errorMessage).not.toBeVisible();
});