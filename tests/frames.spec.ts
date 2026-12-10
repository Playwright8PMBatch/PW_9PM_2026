/*  frameLocator(),  
    frame - names, 
    frames- all frames,
*/
import {test,expect} from '@playwright/test'

test("get All iFrames",async({page})=>{
    await page.goto('https://www.w3schools.com/html/default.asp');
    let frames = page.frames();
    console.log(frames.length);   // 9
});

test("access the frame locator", async({page})=>{
    await page.goto('https://www.w3schools.com/html/default.asp');
    await page.locator('.advb-card').click();

})

test("iframe locators", async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/iframe');
    
    const frame = page.frameLocator('#mce_0_ifr');

    let text = await frame.locator('#tinymce').innerText();
    console.log(text);

    await expect(frame.locator('#tinymce')).toHaveText('Your content goes here.')

});

test.only("Nested Frames", async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/nested_frames');
    // Top frames
    const topframe = page.frameLocator('[name="frame-top"]');
                        page.frame('[name="frame-top"]')
    
    const leftframe = topframe.frameLocator('[name="frame-left"]');
    console.log(await leftframe.locator('body').innerText());   //LEFT

    const middleframe = topframe.frameLocator('[name="frame-middle"]');
    console.log(await middleframe.locator('#content').innerText());    //MIDDLE

    const rightframe = topframe.frameLocator('[name="frame-right"]');
    console.log(await rightframe.locator('body').innerText());     //RIGHT

    // bottom frame
    const bottomframe = page.frameLocator('[name="frame-bottom"]');
    const bottomfrm = await bottomframe.locator('body').innerText();
    console.log(bottomfrm)

});


test("registration from", async({page})=>{
    await page.goto('https://vinothqaacademy.com/iframe/')

    const frame = page.frameLocator('[name="registeruser"]')

    await expect(frame.getByRole('heading', {name: 'Registration Form'})).toBeVisible();

    await frame.getByLabel('First Name').fill('Anusha');
    await frame.getByLabel('Last Name').fill("trainer");
    await frame.getByLabel('Last Name').hover();
});