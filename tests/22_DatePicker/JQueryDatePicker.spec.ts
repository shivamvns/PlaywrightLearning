import { test, expect, Locator, Page } from "@playwright/test";


async function selectDate(
    targetYear: string,
    targetMonth: string,
    targetDate: string,
    page: Page,
    isFuture: boolean
) {

    // Select Month and Year
    while (true) {

        const currentMonth = await page
            .locator(".ui-datepicker-month")
            .textContent();

        const currentYear = await page
            .locator(".ui-datepicker-year")
            .textContent();

        // Check whether target month and year are reached
        if (currentMonth === targetMonth && currentYear === targetYear) {
            break;
        }

        if (isFuture) {

            // Navigate to future month
            await page.getByText("Next").click();

        } else {

            // Navigate to previous month
            await page.getByText("Prev").click();
        }
    }


    // Select Date

    const allDates = await page
        .locator("td[data-handler='selectDay'] a")
        .all();

    for (const dt of allDates) {

        const dateText = await dt.innerText();

        if (dateText === targetDate) {

            await dt.click();
            break;
        }
    }
}

test('Date Picker Handling', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");


    //getting the datepicking element

    const datePicker: Locator = page.locator("input#datepicker")
    expect(datePicker).toBeVisible();

    //Approach 1:  by fill method
    // await datePicker.fill("03/30/1997");



    //Approach 2:  by date picker method

    await datePicker.click()  //opens the datepicker



    //select target date
    const year = '2030';
    const month = 'May';
    const date = '10';

    selectDate(year, month, date, page, true);

    await expect(datePicker).toHaveValue("05/10/2030")


    await page.waitForTimeout(9000);


})