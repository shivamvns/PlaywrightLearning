
import { test, expect } from '@playwright/test';

test.only('Trace viewer from context in a specific test', async ({ page, context }) => {

  await context.tracing.start({
    screenshots: true,
    snapshots: true
  });

  try {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator("input[placeholder='Username']").fill('Ramesh1112');
    await page.locator("input[placeholder='Password']").fill('www');
    await page.locator("button[type='submit']").click();

    // Verify the actual error message shown by the application.
    await expect(page.getByText('Invalid credentials')).toBeVisible();

  } finally {
    await context.tracing.stop({
      path: 'trace.zip'
    });
  }

});
