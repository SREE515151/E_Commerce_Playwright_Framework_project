import {test as base, expect,Page,BrowserContext } from '@playwright/test'

import path from 'path'

//Path of the file
const authFile = path.join(__dirname,"..","auth","storageState.json")

//Declare the fixture type
type AuthFixtures = {
    LoggedInPage: Page
}

//Build the fixture
export const test = base.extend<AuthFixtures>({
    LoggedInPage: async({browser},use)=>{
        //Setup
        //Create a new context with Saved Auth State
        const context:BrowserContext = await browser.newContext({
            storageState:authFile
        }   
        );

        //Hand authenticated page to test
        const page: Page = await context.newPage();
        await use(page)
        //-Teardown
        await context.close()

    }
})
export {expect};