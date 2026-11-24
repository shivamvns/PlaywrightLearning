import { test, expect, Locator } from '@playwright/test'





test.only('duplicate remove from Select dropdowns option', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")


    // check all number of options in the select deopdown
    const allOptions: Locator = page.locator("select#colors>option")


    const optionText: string[] = (await allOptions.allTextContents()).map(txt => txt.trim())


    const mySet = new Set<string>()     
    const duplicate: string[] = []

    for (const text of optionText) {
        if (mySet.has(text)) {
            duplicate.push(text);
        }
        else {
            mySet.add(text)
        }

    }

    console.log("Duplicate options are:===>", duplicate)
    console.log("Unique options are:===>", mySet)

})

test('Multi Select dropdowns option sorting', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")


    // check all number of options in the select deopdown
    const allOptions: Locator = page.locator("select#animals>option")


    const optionText: string[] = (await allOptions.allTextContents()).map(txt => txt.trim())

    // const originalList:string[]=optionText;
    // const sortedList:string[]=optionText.sort()

    const originalList: string[] = [...optionText];
    const sortedList: string[] = [...optionText].sort()

    console.log("Original array", originalList)
    console.log("sorted array", sortedList)

    //  expect(originalList).toEqual(sortedList);

})



test('Multi Select dropdowns', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")


    //getting the element and seleting options from the multi select dropdown list
    // await page.locator("select#colors").selectOption(['Red', 'Yellow', 'Green']) //by visible text
    // await page.locator("select#colors").selectOption(['red','green','white']) //by using value attr
    // await page.locator("select#colors").selectOption([{label:'Red'}, {label:'Green'}, {label:'White'}]) //by label name
    // await page.locator("select#colors").selectOption([{ index: 1 }, { index: 2 }, { index: 3 }, { index: 4 }])    // by the index number


    await page.waitForTimeout(3000)

    // check all number of options in the select deopdown
    const allOptions: Locator = page.locator("select#colors>option")
    console.log(await allOptions.count())


    //check a option is present in the dropdown or not.
    const optionText: string[] = (await allOptions.allTextContents()).map(txt => txt.trim())

    // console.log(optionText)

    //check an option present in the dropdown or not
    expect(optionText).toContain('redd')

    //getting the the options from the drpdwn from loops
    for (const option of optionText) {
        console.log(option)
    }
})