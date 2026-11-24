import { test, expect } from "@playwright/test"


test('xpath locators', async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/")



    //abs xpath
    // await expect(await page.locator("/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]")).toBeVisible;


    //relative xpath: can be made by any attribute of the element.
    await expect(await page.locator("//img[@alt='Tricentis Demo Web Shop']")).toBeVisible;


    //and operator
    await page.locator("//input[@type='text' and @value='Search store']").fill("Mobile");

    //or operator
    await page.locator("//input[@type='text' or @value='Search store']").fill("Mobile");


    //relative xpath by xpath functions.

    //text(): exact text
    // await page.locator("//a[text()='Register']")

    //contain: exact text for the used input at any at any location not full exact text req.
    // await page.locator("//a[contains(@class,'ico')]")

    // await page.locator("//a[contains(@class,'nivo-')]")

    //contain with text: partial text at any position
    // await page.locator("//span[contains(text(),'Shopping')]")

    // await page.locator("//a[contains(text(),'Log')]")

    //starts-with: starting value of the attribute.

    // await page.locator("//input[starts-with(@value,'3')]");

    //starts-with +text(): starting complete text value of the attribute.

    // await page.locator("//input[starts-with(text(),'14.1')]");
 
    //normalize-space(): Used to remove extra spaces from text.Very useful when text contains unwanted spaces

    // await page.locator("//a[normalize-space()='14.1-inch Laptop']");
    // await page.locator("//span[normalize-space()='Shopping cart']");

}
)