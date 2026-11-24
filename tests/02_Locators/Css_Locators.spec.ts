import {test, expect,Locator} from '@playwright/test'


test("CssSelector", async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");


// tag id: tag#id

// const searchterms: Locator=page.locator("input#small-searchterms");
// // await searchterms.fill("Tshirts")
// await expect(searchterms).toBeVisible()

// tag name is not mandatory req in css selector
// const searchterms: Locator=page.locator("#small-searchterms");
// await searchterms.fill("Tshirts")
// // await expect(searchterms).toBeVisible()



// tag class: tag.classname

// const searchterms: Locator=page.locator("input.search-box-text");
// await searchterms.fill("Tshirts")
// await expect(searchterms).toBeVisible()

// tag name is not mandatory req in css selector
// const searchterms: Locator=page.locator(".small-searchterms");
// await searchterms.fill("Tshirts")
// // await expect(searchterms).toBeVisible()



// tag attribute: tag[attribute="value"]
// const searchterms: Locator=page.locator("input[name='q']");
// await searchterms.fill("Tshirts")


// tag class attribute 	tag.classname[attribute="value"]
const searchterms: Locator=page.locator("input.search-box-text[value='Search store']");
await searchterms.fill("Tshirts")

await page.waitForTimeout(5000);
})