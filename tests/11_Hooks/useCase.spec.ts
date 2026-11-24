
import { test, expect, Page, BrowserContext } from '@playwright/test';

let page: Page;
let context: BrowserContext;

test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();

    await page.goto('https://www.demoblaze.com/');
});

test.afterAll(async () => {
    await context.close();
});

test('Login', async () => {
    await page.locator('#login2').click();

    await page.locator('#loginusername').fill('Ravi112');
    await page.locator('#loginpassword').fill('varanasi');

    await page.locator("button[onclick='logIn()']").click();

    await expect(page.locator('#nameofuser')).toBeVisible();
});

test('Find NO of products', async () => {
    const products = page.locator('#tbodyid .hrefch');

    await expect(products).toHaveCount(9);

    console.log('Number of products:', await products.count());
});

test('Add Product to cart', async () => {

    await page.getByText('Samsung galaxy s6', { exact: true }).click();

    const dialogPromise = page.waitForEvent('dialog');

    await page.locator('.btn.btn-success.btn-lg').click();

    const dialog = await dialogPromise;

    expect(dialog.message()).toContain('Product added');

    await dialog.accept();
});
