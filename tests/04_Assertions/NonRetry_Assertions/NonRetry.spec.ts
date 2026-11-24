import { test, expect } from '@playwright/test';

test('Non-Retry Assertion', async ({ page }) => {
  const actualTitle = 'Playwright';
  const expectedTitle = 'Playwright';

  expect(actualTitle).toBe(expectedTitle);
});