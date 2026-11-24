import { test, expect } from '@playwright/test'


test('Screenshots', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const timestamp = Date.now();

    // Full-page screenshot with timestamp
    // await page.screenshot({
    //   path: `screenshots/fullpage_${timestamp}.png`,
    //   fullPage: true
    // });

    // 2. Visible screen screenshot
    // await page.screenshot({ path: `screenshots/visibleScreen_${timestamp}.png` });

    // 3. Screenshot of a specific element
    // await page.locator("//h2[normalize-space()='Dynamic Web Table']").screenshot({ path: `screenshots/Dynamic Web Table_${timestamp}.png`  });

    // 4. Screenshot after opening a website
    // await page.goto('https://example.com');
    // await page.screenshot({ path: 'homepage.png' });

    // 5. Screenshot with custom image quality (JPEG)
    // await page.screenshot({ path: 'page.jpg', type: 'jpeg', quality: 80 });



    // 7. Screenshot with animations disabled
    // await page.screenshot({ path: 'page.png', animations: 'disabled' });

    // 9. Screenshot of a specific section
    // await page.locator('.header').screenshot({ path: 'header.png' });

    // 10. Screenshot with a hidden cursor
    // await page.screenshot({ path: 'page.png', caret: 'hide' });
})


test.only('Screenshots from config', async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");



    await page.locator("input[placeholder='Username']").fill("Ramesh1112")
    await page.locator("input[placeholder='Password']").fill("www")
    await page.locator("button[type='submit']").click()

    // Verify that the error message appears
    await expect(page.getByText('Invalid credentialss')).toBeVisible();

})


