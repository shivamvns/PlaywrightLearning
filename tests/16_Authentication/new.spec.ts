


import { test, expect } from '@playwright/test';

test('Studios Authentication Setup', async ({ page }) => {
    await page.goto('https://studio.phot.ai/');

    await page.locator("//button[normalize-space()='Login']").click();

    // 1. Capture the Google login popup window when clicking "Continue with Google"
    const popupPromise = page.waitForEvent('popup');
    await page.locator("//div[normalize-space()='Continue with Google']").click();
    const googlePage = await popupPromise;

    // 2. Perform the login actions on `googlePage` (not `page`)
    await googlePage.getByLabel('Email or phone').fill('shivamsrivastava@phot.ai');
    await googlePage.getByRole('button', { name: 'Next' }).click();

    await googlePage.getByLabel('Enter your password', { exact: true }).fill('Shivam01094@');
    await googlePage.getByRole('button', { name: 'Next' }).click();

    // 3. Wait for the popup to close and the main app to finish authenticating
    await googlePage.waitForEvent('close');
    await page.waitForLoadState('networkidle');

    // // 4. Save authenticated browser state (must use `await`)
    // await page.context().storageState({ path: 'test_data/authentication.json' });
});
