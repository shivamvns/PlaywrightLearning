import { test, expect, Frame } from '@playwright/test'


test('Frame handling via Frame Objects', async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/")

    //total number of frames
    const frames: Frame[] = page.frames();
    console.log(frames.length);

    // We can handle iframes in playwright by multiple methods.
    // By Frame Object >>>   A)Frame's name B) frame's uRL
    // By Frame Locator >>> Either by CSS Selector or Xpath of the frame


    // Approach 1: using Frame Objects
    // B) frame's uRL

    await page.waitForTimeout(3000)
    const frame = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_1" });    //frame 1

    if (frame) {

        // input box under frame1
        await frame.locator("input[name='mytext1']").fill("shivam")
    }
    else {
        console.log("Frame is not available")
    }

})


test('Frame handling via frame Locator', async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/")



    // Approach 2: using Frame Locator

    const frame = page.frameLocator("frame[src='frame_3.html']");    //frame 1

    if (frame) {

        // input box under frame1
        await frame.locator("input[name='mytext3']").fill("shivam")
    }
    else {
        console.log("Frame is not available")
    }

})



test('Nested Frame Handling', async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/")



    // We can handle iframes in playwright by multiple methods.

    // By Frame Object >>>   A)Frame's name B) frame's uRL
    // By Frame Locator >>> Either by CSS Selector or Xpath of the frame


    // Approach 2: using Frame Locator


    await page.waitForTimeout(3000)
    const frame = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_3" });    //frame 1

    if (frame) {

        const childFrames: Frame[] = frame.childFrames();
        console.log(childFrames.length)

        // const radio=childFrames[0].getByLabel('I am a human', { exact: true })
        //    await radio.check();
        const input = childFrames[0].locator('input.Hvn9fb')
        await input.fill("Shivam Srivastava")

    }
    else {
        console.log("Frame is not available")
    }

})


test.only('Frame 5 link assignment', async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame = page.frame({
        url: "https://ui.vision/demo/webtest/frames/frame_5"
    });

    if (frame) {

        // Click link inside Frame 5
        await page
            .frameLocator('[src*="frame_5.html"]')
            .getByRole('link', { name: 'https://a9t9.com' })
            .click();

        await page.waitForTimeout(3000);

        // Locate logo
        const logo = frame.locator(
            "img[alt='Ui.Vision by a9t9 software - Image-Driven Automation']"
        );

        // Assertion
        await expect(logo).toBeVisible();

    } else {
        console.log("Frame is not available");
    }

});