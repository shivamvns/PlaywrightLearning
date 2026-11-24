import{test, expect} from '@playwright/test'

test.only('Trace viewer from config', async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");



    await page.locator("input[placeholder='Username']").fill("Ramesh1112")
    await page.locator("input[placeholder='Password']").fill("www")
    await page.locator("button[type='submit']").click()

    // Verify that the error message appears
    await expect(page.getByText('Invalid credentialss')).toBeVisible();

})