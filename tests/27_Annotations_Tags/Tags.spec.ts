import { test, expect } from '@playwright/test'

//old way  -- single tag
// test('@sanity test 5', async ({ page }) => {
//     console.log("This is a UI Test");

// });

//old way  -- multiple tag
// test('@sanity test 6', async ({ page }) => {
//     console.log("This is a UI Test");
// });


//new way - single tag
test('test 7', { tag: '@UI', }, async ({ page }) => {
    await page.goto("https://www.google.com/")

});

//new way - multiple tag
test('test 8', { tag: ['@UI', '@regression'] }, async ({ page }) => {
    await page.goto("https://www.google.com/")
    
});

test('test 9', { tag: ['@UI', '@regression'] }, async ({ page }) => {
    await page.goto("https://www.google.com/")
    
});


// only @fast tag tests will execute
// npx playwright test --grep "@fast"

// Except the  @fast tag tests all other will execute  -- inverted
// npx playwright test --grep-invert "@fast"


// both tags @fast and @slow contain tests will execute
// npx playwright test --grep "(?=.*@fast)(?=.*@slow)"

//those tests which are either fast or slow will execute.
// npx playwright test --grep --% "@fast^|@slow"


