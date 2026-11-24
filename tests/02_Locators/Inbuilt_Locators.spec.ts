import{test, expect, Locator} from '@playwright/test'


test('Built-inLocators', async({page})=>{

    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // await page.goto("https://demo.nopcommerce.com/"); 
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html#") // for testID locator

    //getByAltText
    // const logo:Locator = await page.getByAltText('company-branding').first();
    // await expect(logo).toBeVisible();

    //getByPlaceholder
    // const username =await page.getByPlaceholder('Username').fill('Admin');
    // const password =await page.getByPlaceholder('Password').fill('admin123');

    //getbyRole
    // await page.getByRole('button', { name: 'Login' }).click()
    //    await page.getByRole('link', { name: 'Register' }).click()

    //getByText
    // await expect(await page.getByText('My Actions')).toBeVisible();

    // page.getByLabel
    // await page.getByLabel('First name:').fill("Admin");

    // page.getByTitle
//  await expect(await page.getByTitle('Show products in category Electronics')).toBeVisible

    //page.getByTestId
    // await expect(page.getByTestId('profile-name')).toHaveText("John Doe");
})