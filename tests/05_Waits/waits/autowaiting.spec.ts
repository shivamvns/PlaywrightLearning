import { test, expect } from '@playwright/test';

test('Automation and forcing', async ({ page }) => {


    test.setTimeout(50000);  //locally setting timeout for this particular test only
    await page.goto("https://demowebshop.tricentis.com/")


    //Assertionss- Auto wait works

    // await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    // await expect(page.locator("h2.topic-html-content-header")).toBeVisible();



    //Actions- Auto wait works

    // await page.locator("input#small-searchterms").fill("Laptop");
    // await page.locator("input[value='Search']").click();



    // forcing
    // await page.locator("input#small-searchterms").fill("Laptop", { force: true });
    // await page.locator("input[value='Search']").click({ force: true });



    await expect(page).toHaveURL("https://demowebshop.tricentis.com/", { timeout: 10000 });  //locally setting timeout for a assertion
    await expect(page.locator("h2.topic-html-content-header")).toBeVisible({ timeout: 10000 }); //locally setting timeout for a assertion


})