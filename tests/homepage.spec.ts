// This i created for learning the Fixture part

// Import the custom Playwright test (with the Bondar setup fixture) and assertion helper.
import { test, expect } from './18_Fixtures/bondar.fixture';

// Check that the first test opens the expected Bondar Academy homepage.
test('Verify Bondar Academy homepage', async ({ page, bondarPage }) => {

    // Website is already opened by the fixture

    // Assert that the current page URL matches the homepage URL.
    await expect(page).toHaveURL('https://bondaracademy.com/');

    // Print a message after the URL assertion succeeds.
    console.log('Homepage URL verified');

}); // Finish the homepage URL test.

// Check that the homepage document title contains the expected academy name.
test('Verify homepage title', async ({ page, bondarPage }) => {

    // Website is already opened by the fixture

    // Assert that the page title matches the Bondar Academy pattern.
    await expect(page).toHaveTitle(/Bondar Academy/);

}); // Finish the homepage title test.

// Check that the homepage logo is visible.
test('Verify homepage logo', async ({ page, bondarPage }) => {

    // Website is already opened by the fixture

    // Find the first Bondar Academy logo image inside a link and assert it is visible.
    await expect(page.locator("a[class='logo'] img[alt='Bondar Academy']").first()).toBeVisible();

}); // Finish the homepage logo test.