import { test, expect } from '@playwright/test';

test('handle tabs', async ({ context, page: parentPage }) => {
  await parentPage.goto('https://testautomationpractice.blogspot.com/');

  // Wait for the new tab event while triggering the click
  const [childPage] = await Promise.all([
    context.waitForEvent('page'),
    parentPage.locator('button:has-text("New Tab")').click(),
  ]);

  // Ensure the new tab finishes loading
  await childPage.waitForLoadState();

  // --- Approach 1: Inspect via context.pages() ---
  const pages = context.pages();
  console.log('Number of pages created:', pages.length);
  console.log('Title of Parent page (from array):', await pages[0].title());
  console.log('Title of Child page (from array):', await pages[1].title());

  // --- Approach 2: Direct references (Recommended) ---
  console.log('Title of the Parent page:', await parentPage.title());
  console.log('Title of the Child page:', await childPage.title());

  // Clean up
  await childPage.close();
});