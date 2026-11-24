import { test, expect, Locator } from '@playwright/test'


test('dynamic table handling', async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table")


    // Table Element
    const table: Locator = page.locator("table.table>tbody")

    await expect(table).toBeVisible();


    //find the total number of columns
    const columns: Locator[] = await page.locator("table.table>thead th").all()
    console.log(columns.length)



    //find the total number of rows
    const rows: Locator[] = await table.locator("tr").all()
    console.log(rows.length)

    // Get the CPU value of the Chrome browser which is dynamically changing

    //reading each row for chrome presence
    let cpuLoad = ''
    for (const row of rows) {
        const processName: string = await row.locator("td").nth(0).innerText()

        if (processName === "Chrome") {
            cpuLoad = await row.locator('td:has-text("%")').innerText()
            cpuLoad = await row.locator("td", { hasText: '%' }).innerText()
            console.log("CPU Load Of Chrome is:", cpuLoad)
            break
        }
    }

    const chromeCPU: string = await page.locator("p[id='chrome-cpu']").innerText()
    const cpuUsage = chromeCPU?.split(':')[1].trim();
    console.log(chromeCPU)


    if (cpuUsage.includes(cpuLoad)) {
        console.log("CPU load of Chrome is equal")

    } else {
        console.log("PU load of Chrome is not Equal")
    }



     expect(cpuUsage).toContain(cpuLoad)
})