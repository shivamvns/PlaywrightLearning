import { test, expect } from '@playwright/test';

// Define a named test case — Playwright will display this name in the test report
test('BStack Demo — price sort and product info', async ({ page }) => {

  // ── Step 1: Navigate to the webpage ───────────────────────────────

  // Open the BStack demo e-commerce website in the browser
  await page.goto('https://www.bstackdemo.com/');

  // Wait until all network requests finish — ensures products are fully loaded before interacting
  await page.waitForLoadState('networkidle');

  // ── Step 2: Interact with the "Order by" dropdown ─────────────────

  // Locate the "Order by" dropdown using its CSS class selector
  const orderByDropdown = page.locator("div[class='sort'] select");

  // Assert that the dropdown is visible on the page (not hidden or removed from DOM)
  await expect(orderByDropdown).toBeVisible();

  // Assert that the dropdown is enabled and not disabled (user can interact with it)
  await expect(orderByDropdown).toBeEnabled();

  // Select the option whose visible label is "Price (Lowest to highest)" from the dropdown
  await orderByDropdown.selectOption({ value: 'lowestprice' });

  // Wait 1 second (1000ms) to allow the product list to re-render after sorting
  await page.waitForTimeout(1000);

  // ── Step 3: Retrieve and print product information ─────────────────

  // Locate ALL product price elements using the nested class selector
  const priceElements = page.locator('.shelf-item__price .val');

  // Locate ALL product name elements using the shelf item title class
  const nameElements = page.locator('.shelf-item__title');

  // Get the total number of price elements found on the page
  const priceCount = await priceElements.count();

  // Get the total number of name elements found on the page
  const nameCount = await nameElements.count();

  // Assert that the number of prices equals the number of names (data is consistent)
  expect(priceCount).toBe(nameCount);

  // Print a confirmation message with the total product count to the console
  console.log(`✔ Count verified — ${priceCount} products found\n`);

  // Declare an empty array to store all numeric prices
  const prices: number[] = [];

  // Declare an empty array to store all product name strings
  const names: string[] = [];

  // Loop through each product index from 0 to (total count - 1)
  for (let i = 0; i < priceCount; i++) {

    // Get the raw inner text of the i-th price element (e.g. "$649.00")
    const rawPrice = await priceElements.nth(i).innerText();

    // Get the inner text of the i-th product name element
    const name = await nameElements.nth(i).innerText();

    // Strip all non-numeric characters (like "$" and spaces), then parse as a float number
    const numericPrice = parseFloat(rawPrice.replace(/[^0-9.]/g, ''));

    // Add the parsed numeric price into the prices array
    prices.push(numericPrice);

    // Add the trimmed product name (removing leading/trailing whitespace) into the names array
    names.push(name.trim());

    // Print each product name (padded to 30 chars for alignment) and its price to the console
    console.log(`  ${name.trim().padEnd(30)} $${numericPrice.toFixed(2)}`);

  } // end of for loop

  // ── Step 4: Lowest priced product ─────────────────────────────────

  // Access the first element (index 0) — it's the cheapest since list is sorted low→high
  const lowestPrice = prices[0];

  // Access the name at index 0 to match the lowest price product
  const lowestName = names[0];

  // Print the lowest priced product name and its price to the console
  console.log(`\n🟢 Lowest:  ${lowestName} — $${lowestPrice.toFixed(2)}`);

  // ── Step 5: Highest priced product ────────────────────────────────

  // Access the last element — it's the most expensive after low→high sort
  const highestPrice = prices[prices.length - 1];

  // Access the name at the last index to match the highest price product
  const highestName = names[names.length - 1];

  // Print the highest priced product name and its price to the console
  console.log(`🔴 Highest: ${highestName} — $${highestPrice.toFixed(2)}\n`);

}); // end of test block