import {test,expect} from '@playwright/test';

test('MouseDragAndDrop', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");


    const item = await page.locator("#draggable");
    const dropar = await page.locator("#droppable");

    // Approach 1
    // await item.hover();
    // await page.mouse.down();

    // await dropar.hover()
    // await page.mouse.up();

    

    //Approach 2
    await item.dragTo(dropar);
    await page.waitForTimeout(3000);

    await page.waitForTimeout(10000);
})
