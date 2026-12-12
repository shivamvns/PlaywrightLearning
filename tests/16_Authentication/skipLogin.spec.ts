



import { test, expect } from '@playwright/test';

test('skipLogin test case', async ({ page }) => {

    // 1. Open OrangeHRM login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');


    // Verify Dashboard heading
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();
});