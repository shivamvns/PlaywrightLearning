import {test,expect} from '@playwright/test';

test('MouseRightClick', async({page})=>{

    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");


    const bttn=await page.locator("//span[text()='right click me']");

    await bttn.click({button:'right'})
    

  

    await page.waitForTimeout(5000);
})
