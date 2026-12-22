// This i created for learning the Fixture part

import { test, expect } from './18_Fixtures/bondar.fixture';
test('Verify Bondar Academy homepage', async ({ page, bondarPage }) => {

    // Website is already opened by the fixture

    await expect(page).toHaveURL('https://bondaracademy.com/');

    console.log('Homepage URL verified');

});

test('Verify homepage title', async ({ page, bondarPage }) => {

    // Website is already opened by the fixture

    await expect(page).toHaveTitle(/Bondar Academy/);

});

test('Verify homepage logo', async ({ page, bondarPage }) => {

    // Website is already opened by the fixture

    await expect(page.locator("a[class='logo'] img[alt='Bondar Academy']").first()).toBeVisible();

});