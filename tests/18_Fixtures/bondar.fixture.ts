//Created a custom setup fixture and used it in homepage.spec.ts file

// Import Playwright's base test under the name "base", along with its expect assertion helper.
import { test as base, expect } from '@playwright/test';

// Define the additional fixture value exposed to tests that use this custom test.
type MyFixture = {

    // The setup fixture does not provide a value; it only performs setup and cleanup.
    bondarPage: void;
    
} // End of the custom fixture type.

// Extend Playwright's base test with the custom Bondar Academy fixture.
export const test = base.extend<MyFixture>({

    // Define setup and teardown for the bondarPage fixture.
    bondarPage:async({page}, use)=>{

        // Navigate to Bondar Academy before the test runs.
        await page.goto("https://bondaracademy.com/");

        // Run the test, making the page available through the built-in page fixture.
        await use();

        // Log a message after the test has finished.
        console.log("Test Execution Completed");

    } // End of the fixture callback.

}); // Finish extending Playwright's base test.

// Re-export Playwright's expect helper so test files can import it from this fixture.
export {expect}