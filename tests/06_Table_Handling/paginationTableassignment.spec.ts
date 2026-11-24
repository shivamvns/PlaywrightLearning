import { test, expect, Page, Locator } from '@playwright/test';

test('Select all checkboxes from all paginated pages', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Total number of pages
    const totalPages = await page.locator("ul#pagination li").count();

    console.log(`Total Pages : ${totalPages}`);

    //iterate over every pages
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
        console.log(`${pageNumber}`)

        //click page number
        await page.locator(`#pagination li:nth-child(${pageNumber}) a`).click()

        // Get total rows in current page
        const rows = page.locator("#productTable tbody tr");
        const rowCount = await rows.count();

        console.log(`Number of rows in current page ${rowCount}`);

        //Iterate through every row

        for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
            const row = rows.nth(rowIndex);



            //read row data
            // Read row data (optional)
            const productId = await row.locator("td").nth(0).innerText();
            const productName = await row.locator("td").nth(1).innerText();
            const price = await row.locator("td").nth(2).innerText();

            console.log(`${productId} | ${productName} | ${price}`);



            //CheckBox
            const checkbox = row.locator("input[type='checkbox']");
            if (!(await checkbox.isChecked())) {
                await checkbox.check();
                console.log(`Checkbox checked for ${productName}`);
            }



        }


    }

    await page.waitForTimeout(5000)
    console.log("All Checkboxes are selected successfully")
});