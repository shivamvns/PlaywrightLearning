import { test, expect } from '@playwright/test'


test('Hidden dropdown handling', async ({ page }) => {

     test.setTimeout(300_000); // 2 minutes
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.waitForTimeout(8000);
    await page.locator("input[placeholder='Username']").fill("Admin");
    await page.locator("input[placeholder='Password']").fill("admin123");

    await page.locator("button[type='submit']").click();



    await page.getByText('PIM').click();
    await page.waitForTimeout(4000);
    await page.locator('.oxd-select-text-input').click()

    await page.waitForTimeout(4000);
    const drpdwnText: string[] = await page.locator("div[role='listbox'] span").allTextContents();
    console.log(drpdwnText.length)

    console.log(drpdwnText)

})