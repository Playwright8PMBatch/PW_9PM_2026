import {expect} from '@playwright/test';
import { loginPage } from '../pages/loginPage';
import {test} from '../fixtures/cutomfixture';
import dotenv from 'dotenv'
import path from 'node:path';
import {STorageStateutils} from '../utils/StorageStateUtils'

dotenv.config();

test("Storage State with Env Data", async({page, loginPage})=>{
        await loginPage.navigate();

        let email = process.env.DEMO_EMAIL;
        let pass = process.env.DEMO_PASSWORD;
        console.log(email, pass);

        await loginPage.EnterLoginDetails();

    // Storage State:
    await page.context().storageState({path: 'playwright/.auth/user.json'});
    
    await page.waitForTimeout(5000);
});

test("StorageState automatic Retry", async({browser,page, loginPage})=>{
    let authFile = STorageStateutils.AUTH_FILE;

    if(STorageStateutils.isStorageStateValid()){
        const context = browser.newContext({storageState:authFile});
    };
    await loginPage.navigate();
    await loginPage.EnterLoginDetails();
})