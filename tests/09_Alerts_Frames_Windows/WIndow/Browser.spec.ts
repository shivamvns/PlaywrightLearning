import { test, expect, chromium } from '@playwright/test'

// browser----> Context ---->pages

// browser--->chromium, firefox,webkit
//Contexts ---> We can have multiple contexts for multiple users/apps for the same browser
                //  provide a way to operate multiple independentbrowser sessions
//pages ---> new Tab, window, Pop up

test('browser context demo',async ({ }) => {

    const browser= await chromium.launch()     // create browser
    const context= await browser.newContext();  // create context

    //creating 2 pages
    const page1= await context.newPage(); 
    const page2= await context.newPage(); 

    console.log("No of pages created:", context.pages().length)
    // await page1.goto("https://testautomationpractice.blogspot.com/")

})