import { test, expect, Locator } from '@playwright/test'


test('Static Web Table', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")


    //getting the table element
    const table: Locator = page.locator("table[name='BookTable'] tbody")

    await expect(table).toBeVisible();   // assertions

    // count number of rows in a table

    //aproach 1
    // const rows: Locator = page.locator("table[name='BookTable'] tbody tr")  
    const rows: Locator = table.locator("tr")     //chaining css selector
    await expect(rows).toHaveCount(7)

    //aproach 2
    // const rows: Locator = page.locator("table[name='BookTable'] tbody tr")  
    // const rows: Locator = table.locator("tr")     //chaining css selector
    // const rowCount:number=await rows.count()
    //  expect(rowCount).toBe(7)

    //Count number of headers/columns

    //aproach 1
    // const columns:Locator=page.locator("table[name='BookTable'] tbody tr th");
    const columns: Locator = rows.locator("th");           //chaining css selector
    await expect(columns).toHaveCount(4);


    //aproach 2
    // const columns: Locator = page.locator("table[name='BookTable'] tbody tr th")  
    // const columns: Locator = table.locator("th")     //chaining css selector
    // const columnCount: number = await columns.count()
    // expect(columnCount).toBe(4)


    // read all data from the 1st row or any other row

    const secondRowCells: Locator = rows.nth(2).locator('td');
    const secondRowData: string[] = await secondRowCells.allInnerTexts()
    // console.log("2nd Row Data: ", secondRowData)


    await expect(secondRowCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500'])  //Assertions


    //printing second row data
    // for(let txt of secondRowData){
    //     console.log(txt)
    // }



    //read all the data from the table.
    const allRowData = await rows.all()

    // for(let row of allRowData){
    //     const cols=await row.locator('td').allInnerTexts();
    //     console.log(cols)
    // }


    //print book names where author is Mukesh
    // const mukeshBooks: string[] = [];

    // for (let row of allRowData.slice(1)) {
    //     const cells = await row.locator('td').allInnerTexts();
    //     const author = cells[1]
    //     const book = cells[0]

    //     if (author === 'Amit') {
    //         console.log(`${book}, ${author}`)
    //         mukeshBooks.push(book);
    //     }

    // }
    // expect(mukeshBooks).toHaveLength(2);


    //print book names where subject name is Selenium


    const SubjectSelenium: string[] = [];

    for (let row of allRowData.slice(1)) {
        const cells = await row.locator('td').allInnerTexts();
        const Subject = cells[2]
        const BookName = cells[0]

        if (Subject === 'Selenium') {
            // console.log(`${BookName},  ${Subject}`)
            SubjectSelenium.push(Subject)

        }

    }

    await expect(SubjectSelenium).toHaveLength(2);

    // console.log(mukeshBooks);




    // get total number of price

    let totalPrice: number = 0;

    for (let row of allRowData.slice(1)) {
        const cells = await row.locator('td').allInnerTexts();
        const Price = cells[3]


        totalPrice = totalPrice + parseInt(Price)

    }
    console.log("Total Price:", totalPrice);
    expect(totalPrice).toBe(7100)


})