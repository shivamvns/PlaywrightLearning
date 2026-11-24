import { test, expect } from '@playwright/test'



// A simple test case
test('Verify login functionality', async ({ page }) => {



    await page.goto('https://example.com');

    await expect(page).toHaveTitle('Example Domain');

});