import { test, expect } from '@playwright/test';

test('Wheel actions', async ({ page }) => {

    await page.goto("https://www.naukri.com/");

    // 6. Scroll down
    await page.mouse.wheel(0, 500);

    await page.waitForTimeout(5000)
})
