import { test, expect } from '@playwright/test';

test('Agoda Date Picker Test - Check-in and Check-out', async ({ page }) => {

    await page.goto('https://www.agoda.com/en-in/');


    await page.locator("//*[@id='check-in-box']/div/div").click();

    await page.waitForTimeout(5000);


    // ==========================================
    // CHECK-IN DATE SELECTION
    // ==========================================

    let checkinYear: string = "2026";
    let checkinMonth: string = "September";
    let checkinDay: string = "22";


    // Navigate through the calendar
    while (true) {

        // Get the current month and year
        const currentMonthYear = await page
            .locator(".DayPicker-Caption")
            .nth(0)
            .innerText();

        console.log("Current Month and Year:", currentMonthYear);


        // Split month and year
        const currentMonth = currentMonthYear.trim().split(/\s+/)[0];
        const currentYear = currentMonthYear.trim().split(/\s+/)[1];


        // Check whether the target month and year are reached
        if (
            currentMonth === checkinMonth &&
            currentYear === checkinYear
        ) {
            break;
        }


        // Navigate to the previous month
        await page.locator(".DayPicker-NavButton--prev").click();

    }


    // ==========================================
    // SELECT CHECK-IN DATE
    // ==========================================

    // Get all dates from the first calendar
    const allDates = await page
        .locator(".DayPicker-Month")
        .nth(0)
        .locator(".DayPicker-Day:not(.DayPicker-Day--outside)")
        .all();


    for (const date of allDates) {

        const dateText = await date.innerText();

        if (dateText.trim() === checkinDay) {

            await date.click();

            console.log("Check-in Date Selected:", checkinDay);

            break;
        }
    }


    // ==========================================
    // CHECK-OUT DATE SELECTION
    // ==========================================

    let checkoutYear: string = "2026";
    let checkoutMonth: string = "October";
    let checkoutDay: string = "05";


    // Navigate through the calendar
    while (true) {

        // Get the current month and year from both calendars
        const firstCalendar = await page
            .locator(".DayPicker-Caption")
            .nth(0)
            .innerText();

        const secondCalendar = await page
            .locator(".DayPicker-Caption")
            .nth(1)
            .innerText();


        console.log("First Calendar:", firstCalendar);
        console.log("Second Calendar:", secondCalendar);


        // Split month and year
        const firstMonth = firstCalendar.trim().split(/\s+/)[0];
        const firstYear = firstCalendar.trim().split(/\s+/)[1];

        const secondMonth = secondCalendar.trim().split(/\s+/)[0];
        const secondYear = secondCalendar.trim().split(/\s+/)[1];


        // Check whether target checkout month and year are visible
        if (
            (firstMonth === checkoutMonth && firstYear === checkoutYear) ||
            (secondMonth === checkoutMonth && secondYear === checkoutYear)
        ) {
            break;
        }


        // Navigate to the next month
        await page.locator(".DayPicker-NavButton--next").click();

    }


    // ==========================================
    // SELECT CHECK-OUT DATE
    // ==========================================

    // Convert checkout month name into month number
    const checkoutMonthNumber = String(
        new Date(`${checkoutMonth} 1, 2000`).getMonth() + 1
    ).padStart(2, "0");


    // Construct checkout date
    const checkoutDateString =
        `${checkoutYear}-${checkoutMonthNumber}-${checkoutDay.padStart(2, "0")}`;


    // Locate the checkout date using data-selenium-date
    const checkoutDate = page.locator(
        `[data-selenium-date="${checkoutDateString}"]`
    );


    // Verify checkout date is visible
    await expect(checkoutDate).toBeVisible();


    // Select checkout date
    await checkoutDate.click();


    console.log("Check-out Date Selected:", checkoutDateString);


    // ==========================================
    // FINAL VALIDATION
    // ==========================================

    console.log("Check-in Date:", `${checkinDay} ${checkinMonth} ${checkinYear}`);

    console.log("Check-out Date:", `${checkoutDay} ${checkoutMonth} ${checkoutYear}`);

});