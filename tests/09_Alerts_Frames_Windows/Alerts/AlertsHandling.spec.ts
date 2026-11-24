import { test, expect } from "@playwright/test"



test('Simple Alert', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    //Enabling dialog handler for handling the alerts
    page.on('dialog', async dialog => {
        console.log("Dialog type is:", dialog.type())
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    })


    await page.locator("button#alertBtn").click()    //tapping on the alert
})





test('Confirmation Alert', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    //Enabling dialog handler for handling the alerts
    page.on('dialog', async dialog => {
        console.log("Dialog type is:", dialog.type())

        // await dialog.accept();
        await dialog.dismiss();
    })

    // expect(page.locator("p#demo")).toHaveText("You pressed OK!")
    expect(page.locator("p#demo")).toHaveText("You pressed Cancel!")


    await page.locator("button#confirmBtn").click()    //tapping on the alert
})



test.only('Prompt Alert', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    //Enabling dialog handler for handling the alerts
    page.on('dialog', async dialog => {
        console.log("Dialog type is:", dialog.type())
        console.log("dialog Text:", dialog.message());
        expect(dialog.message()).toContain("Please enter your name:");

        expect(dialog.defaultValue()).toContain("Harry Potter")

        // await dialog.accept('Shivam');
        await dialog.dismiss();
    })

    // expect(page.locator("p#demo")).toHaveText("You pressed OK!")
    // expect(page.locator("p#demo")).toHaveText("Hello Shivam! How are you today?")
    expect(page.locator("p#demo")).toHaveText("User cancelled the prompt.")

    await page.locator("button#promptBtn").click()    //tapping on the alert
})