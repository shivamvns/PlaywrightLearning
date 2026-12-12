
import { test, expect } from '@playwright/test';

test('OrangeHRM Authentication Setup', async ({ page }) => {

  // 1. Open OrangeHRM login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // 2. Enter username
  await page.getByPlaceholder('Username').fill('Admin');

  // 3. Enter password
  await page.getByPlaceholder('Password').fill('admin123');

  // 4. Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  



  // 7. Save authenticated browser state
page.context().storageState({path: 'test_data/authentication.json'})

});