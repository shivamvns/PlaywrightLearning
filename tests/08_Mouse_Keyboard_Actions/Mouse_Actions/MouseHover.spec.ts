import {test,expect} from '@playwright/test';

test('mousehover', async ({ page }) => {

    await page.goto("https://www.naukri.com/");

    const Job = await page.locator("//span[normalize-space()='Jobs']");
    const role = await page.locator("//div[contains(text(),'Fresher jobs')]");


    await Job.hover();
    await role.hover();
    await role.click();

    await page.waitForTimeout(9000);
})
