import { test, expect, Locator } from '@playwright/test'


test('Select dropdowns', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")


    //getting the element and seleting options from the select dropdown list
    // await page.locator("select#country").selectOption('India') //by visible text
    // await page.locator("select#country").selectOption({value:'uk'}) //by using value attr
    // await page.locator("select#country").selectOption({label:'India'}) //by label name
    // await page.locator("select#country").selectOption({index:3})    // by the index number


    await page.waitForTimeout(3000)



    // check all number of options in the select deopdown
    const allOptions: Locator = page.locator("select#country>option")
    // console.log(await allOptions.count())

    //check a option is present in the dropdown or not.
    const optionText: string[] = (await allOptions.allTextContents()).map(txt => txt.trim())

    console.log(optionText)



    //check an option present in the dropdown or not

    expect(optionText).toContain('Japan')

    //getting the the options from the drpdwn from loops
    for(const option of optionText){
        console.log(option)
    }



})