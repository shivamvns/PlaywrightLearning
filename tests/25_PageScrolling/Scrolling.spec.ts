import { test, expect } from '@playwright/test';

test('Page Scrolling', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");


    // Scroll down by pixels
    // page.evaluate("window.scrollBy(0, 500)")

    // await page.waitForTimeout(5000)

    // Scroll to top
    // page.evaluate("window.scrollTo(0, 0)")
    // await page.waitForTimeout(5000)


    // Scroll to bottom
    // page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    // await page.waitForTimeout(5000)


    // Scroll element into view

    // const btn=page.locator("#btn2")
    // btn.scrollIntoViewIfNeeded()

    await page.waitForTimeout(5000)

    // Simulate mouse-wheel scrolling
    await page.mouse.wheel(0, 1200)    // horizontal & vertical

    await page.waitForTimeout(5000)

    // Scroll a specific container
    // locator.evaluate(...)



})
