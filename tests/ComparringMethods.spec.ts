import { test, expect, Locator } from '@playwright/test'



test('Comparing methods', async ({ page }) => {
    test.setTimeout(300_000); // 2 minutes
    await page.goto("https://demowebshop.tricentis.com/");

    const products: Locator = page.locator("h2.product-title");


    //1 innerText() Vs textContent()

    // console.log(await products.nth(1).innerText())
    // console.log(await products.nth(1).textContent())

    // const count = await products.count();

    // for (let i = 0; i < count; i++) {
    //     // const productName: string = await products.nth(i).innerText();
    //     const productName: string|null = await products.nth(i).textContent();
    //     console.log(productName?.trim())
    // }


    //1 AllinnerText() Vs AlltextContent()

//    const allProductInnerText: string[]= await products.allInnerTexts()
//    console.log("all product using AllInnerTexts",allProductInnerText)

//    const allProductTextContent: string[]= await products.allTextContents()
//    console.log("all product using AlltextContent" + allProductTextContent)





//    .all()
const productLocators:Locator[]=await products.all();

// console.log(productLocators)
console.log(productLocators.length)
// console.log(await productLocators[2].innerText())

// using for of loop
// for(let PL of productLocators){
//     console.log(await PL.innerText())
// }

// using for in loop
// for (let i in productLocators){
//     console.log(await productLocators[i].innerText())
// }
})