// 1. Using playwright.config.ts (recommended)
// Records videos according to the configured option.

// use: {
//   video: 'on',
// }


// 2. Using test code
// You can configure video recording for a specific browser context using recordVideo:

import { test, expect } from '@playwright/test';

test('Record video', async ({ browser }) => {
  const context = await browser.newContext({
    recordVideo: {
      dir: 'videos/',
    },
  });

  const page = await context.newPage();

  await page.goto('https://example.com');

  await context.close(); // Saves the video
});