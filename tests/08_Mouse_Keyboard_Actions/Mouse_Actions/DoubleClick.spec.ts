import {test,expect} from '@playwright/test';

test('MousedblClick', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dblclickBtn=await page.locator("//button[normalize-space()='Copy Text']");

    dblclickBtn.dblclick


   const F2= await page.locator("#field2");

   expect(F2).toHaveValue("Hello World!");
     await page.waitForTimeout(5000);
})
