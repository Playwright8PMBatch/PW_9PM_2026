import {test, expect} from '@playwright/test';

test('browser reload, Forward, back actions', async({page})=>{
    await page.goto('https://www.myntra.com/', {waitUntil:'load'});
    // await page.goto('https://www.myntra.com/', {waitUntil:'domcontentloaded'});
    // await page.goto('https://www.myntra.com/', {waitUntil:'networkidle'});
    // click on Kids
    await page.getByRole('link', {name:'Kids'}).first().click();  //first()- 0, last(), nth(1)

    // browser actions
    await page.reload();
    await page.goBack();
    await page.goForward();
});

test.fixme('browser Falkyness', async({page})=>{

    await page.goto('https://www.myntra.com/', {waitUntil: 'load'});

    // click on Kids
    await page.locator('.desktop-main').first().click();

    // browser actions
    await page.reload();
    await page.goBack();
    await page.goForward();
    await page.close();
});



