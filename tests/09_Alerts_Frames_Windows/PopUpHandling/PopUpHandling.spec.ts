import { test, expect } from '@playwright/test';

test('Handle popup', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Start waiting for popup BEFORE clicking
    const [popupPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('#PopUp').click()
    ]);

    await popupPage.waitForLoadState();

    const allPages = context.pages();

    console.log('Number of pages total:', allPages.length);

    // console.log(allPages[0].url())
    // console.log(allPages[1].url())
    // console.log(allPages[2].url())

    for(const pw of allPages){

        const title=await pw.title();
        if(title.includes("Playwright")){
            await pw.locator(".getStarted_Sjon").click();
            await pw.close()
        }
    }

    



await page.waitForTimeout(5000);

});