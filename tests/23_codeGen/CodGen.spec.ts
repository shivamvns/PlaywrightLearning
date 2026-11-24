import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('Ramesh1121');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('Goldy');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#nameofuser')).toContainText('Welcome Ramesh1121');
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.locator('#login2')).toContainText('Log in');
});