import { test, expect, Locator } from '@playwright/test'



test('Read data from all the tables', async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html")

    let hasmorePages = true;

    // table element

    while (hasmorePages) {
        const rows = await page.locator("table#example").all()

        for (let row of rows) {
            console.log(await row.innerText())
        }

        const nxtButton: Locator = page.locator("button[aria-label='Next']");
        const isDisbaled = await nxtButton.getAttribute("class");

        if (isDisbaled?.includes('disabled')) {
            hasmorePages = false;
        }
        else {
            await nxtButton.click()
        }
    }
})




test('Filtering Check', async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html")


    await page.locator("#dt-length-0").selectOption('25') //by visible text

    await page.waitForTimeout(3000)

    const rows = await page.locator("table#example tbody tr").all()

    console.log(rows.length)

    await expect(rows.length).toBe(25)

})


test.only('Searching Check', async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html")


    await page.locator("input.dt-input").fill("Paul") //searchbox

    await page.waitForTimeout(3000)

    const rows = await page.locator("table#example tbody tr").all()

    console.log(rows.length)

    if (rows.length >= 1) {

        let matchFound = false
        for (let row of rows) {
            const text = await row.innerText()
            if (text.includes("Paul Byrd")) {
                console.log("Match Found")
                matchFound = true;
                break;
            }
        }
         expect(matchFound).toBe(true)
    } else {
        console.log("No Rows found with search text")
    }

})