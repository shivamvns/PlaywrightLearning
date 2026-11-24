import { test, expect } from '@playwright/test'


// 1. test.skip() – Skip a test

test('Verify login functionality', async ({ page }) => {

    test.skip();

    await page.goto('https://example.com');

    await expect(page).toHaveTitle('Example Domain');

});

// Conditional skip:
test('Verify1 login functionality', async ({ page, browserName }) => {

    test.skip(browserName === 'firefox', 'Skipping on Firefox');

    await page.goto('https://example.com');

});


// 2. test.fail() – Expected failure Used when a test is expected to fail.

test('Verify incorrect login', async ({ page }) => {

    test.fail();

    await page.goto('https://example.com');

    await expect(page).toHaveTitle('Incorrect Title');

});

// Conditional example:
test('Verify browser-specific behavior', async ({ page, browserName }) => {

    test.fail(browserName === 'webkit', 'Known WebKit issue');

    await page.goto('https://example.com');

});


// 3. test.fixme() – Test needs a fix Used when a test is currently not ready for execution because of a known issue.

test('Verify payment gateway', async ({ page }) => {

    test.fixme();

    await page.goto('https://example.com/payment');

});

// Conditional example:
test('Verify payment on WebKit', async ({ page, browserName }) => {

    test.fixme(browserName === 'webkit', 'Payment flow needs fixing on WebKit');

    await page.goto('https://example.com/payment');

});



// 4. test.slow() – Mark test as slow
// Used when a test requires more execution time than the default timeout.

// Playwright triples the default test timeout.
test('Verify video generation', async ({ page }) => {

    test.slow();

    await page.goto('https://example.com');

    await page.getByRole('button', { name: 'Generate Video' }).click();

    await expect(page.getByText('Video Generated')).toBeVisible();

});


// For example, if the default timeout is 30 seconds, the slow test gets 90 seconds.
// 5. test.only() – Execute a specific test
// Used during debugging when you want to execute only a particular test.

test('Verify login', async ({ page }) => {

    await page.goto('https://example.com');

});

test.only('Verify signup', async ({ page }) => {

    await page.goto('https://example.com/signup');

});

test('Verify logout', async ({ page }) => {

    await page.goto('https://example.com');

});


// Only the signup test will execute.

// Important
// Remove test.only() before committing or pushing code to your repository.

// 6. test.describe() – Group-level annotations
// You can apply annotations to an entire test group.

test.describe('Login Test Suite', () => {

    test.skip();

    test('Verify valid login', async ({ page }) => {

        await page.goto('https://example.com');

    });

    test('Verify invalid login', async ({ page }) => {

        await page.goto('https://example.com');

    });

});


// Both tests will be skipped.
// You can also use conditional annotations:

test.describe('Payment Test Suite', () => {

    test('Verify payment on Firefox', async ({ page, browserName }) => {

        test.skip(browserName !== 'firefox', 'Run only on Firefox');

        await page.goto('https://example.com/payment');

    });

});


// 7. test.setTimeout() – Custom timeout Used to define a custom timeout for an individual test.
test('Verify AI video generation', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto('https://example.com');

    await page.getByRole('button', { name: 'Generate' }).click();

    await expect(page.getByText('Generation Completed')).toBeVisible();

});