import{test, expect} from '@playwright/test'




//Manually configures the retry locally option in playwright.config.ts file for this test.
// test.only('Trace viewer from cli', async ({ page }) => {

//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");



//     await page.locator("input[placeholder='Username']").fill("Ramesh1112")
//     await page.locator("input[placeholder='Password']").fill("www")
//     await page.locator("button[type='submit']").click()

//     // Verify that the error message appears
//     await expect(page.getByText('Invalid credentialss')).toBeVisible();

// })

//Configured the retries option for this test via CLI. 
// # Give failing tests 3 retry attempts
// npx playwright test --retries=3

// test.only('Trace viewer from cli', async ({ page }) => {

//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");



//     await page.locator("input[placeholder='Username']").fill("Ramesh1112")
//     await page.locator("input[placeholder='Password']").fill("www")
//     await page.locator("button[type='submit']").click()

//     // Verify that the error message appears
//     await expect(page.getByText('Invalid credentialss')).toBeVisible();

// })




// Set Retries for Specific Test File or Suite.

// test.describe.configure({ retries: 2 });

// test('sample test', async ({ page }) => {
//   // test steps
// });
























