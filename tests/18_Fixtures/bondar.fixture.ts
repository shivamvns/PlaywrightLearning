//Created a custom setup fixture and used it in homepage.spec.ts file

import{test as base, expect} from '@playwright/test'

type MyFixture={
    bondarPage:void
}


export const test=base.extend<MyFixture>({

    bondarPage:async({page}, use)=>{

        //before test: open Bondar Academy
        await page.goto("https://bondaracademy.com/")

        //give the page to the test
        await use();

        //after test: Cleanup
        console.log("Test Execution Completed")
    }
})

export {expect}