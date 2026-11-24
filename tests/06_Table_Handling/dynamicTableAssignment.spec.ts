import { test, expect, Locator } from '@playwright/test'


test('Static Web Table', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")


    //getting the table element
    const table: Locator = page.locator("table[id='taskTable'] tbody")

    await expect(table).toBeVisible();   // assertions



    //get all the columns
    const column: Locator[] = await page.locator("table[id='taskTable'] thead th").all()
    console.log(column.length)

    //get all the rows

    const rows: Locator[] = await table.locator("tr").all()
    console.log(rows.length)


    //reading each row for chrome presence
    let cpuLoad = ''
    for (const row of rows) {
        const processName: string = await row.locator("td").nth(0).innerText()

        if (processName === "Chrome") {
            cpuLoad = await row.locator('td:has-text("%")').innerText()
            // cpuLoad = await row.locator("td", { hasText: '%' }).innerText()
            console.log("CPU Load Of Chrome is:", cpuLoad)
            break
        }

    }
    const chromeCPU: string = await page.locator("strong.chrome-cpu").innerText()
    console.log(chromeCPU)


    // await page.waitForTimeout(5000)
    expect(chromeCPU).toContain(cpuLoad)

})