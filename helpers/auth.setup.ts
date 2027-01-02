import {test as setup, expect } from '@playwright/test'
import path from 'path'

//Path of the file
const authFile = path.join(__dirname,"..","auth","storageState.json")

//LoginData
const loginData = {
    baseUrl: process.env.BASE_URL!,
    username: process.env.DEMO_USER!,
    password: process.env.DEMO_PASS!,
};

//SetUp :authenticate once and save address

setup('authenticate and save address', async({page,context})=>{
    await page.goto(loginData.baseUrl);

    await page.getByRole('textbox', {
        name: 'Username or email address'
    }).fill(loginData.username);

    await page.getByRole('textbox', {
        name: 'Password  Required'
    }).fill(loginData.password);

    await page.getByRole('button', {
        name: 'Log in'
    }).click();

    await expect(
        page.getByLabel('Account pages')
            .getByRole('link', { name: 'Log out' })
    ).toBeVisible();


    await context.storageState({path:authFile})
    console.log(`Auth state saved to ${authFile}`)
})