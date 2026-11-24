import { test, expect, Locator } from '@playwright/test';

test('Auto Suggest dropdowns', async ({ page }) => {

    await page.goto("https://www.naukri.com/");


    const searchCTA: Locator = page
        .locator("input.suggestor-input").first();   //job title

    // await page.waitForTimeout(5000);
    expect(searchCTA).toBeEnabled();
    expect(searchCTA).toBeVisible();

    await searchCTA.fill("QA")

    await page.waitForTimeout(3000);

    const drpdwnElements: Locator = page.locator("li.tuple-wrap");

    const count: number = await drpdwnElements.count();
    console.log(count);

    const allText: string[] = await drpdwnElements.allTextContents();
    // console.log(allText);

    // using array loops for allTextContents();
    for (let i = 0; i < allText.length; i++) {

        if (allText[i].trim() === 'QA Engineer') {
            await drpdwnElements.nth(i).click();
            break;
        }
    }

    //using traditional loop

    // for (let i = 0; i < count; i++) {
    //     const txt = await drpdwnElements.nth(i).innerText();
    //     if (txt === 'QA Engineer') {
    //         drpdwnElements.nth(i).click()
    //         break

    //     }
    // }

    await page.waitForTimeout(3000);


    // const exCTA = await page
    //     .locator("input#expereinceDD").click();


    // await page.waitForTimeout(5000);

    // const experienceCTA: Locator = page.locator("input#expereinceDD");   //experience field
    // await experienceCTA.click()

    // const experienceCount  =  await page.locator("ul.dropdown>li").count();
    // console.log(experienceCount);



});