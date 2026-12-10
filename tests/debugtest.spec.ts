// Keyboard Operations
import {test,expect} from '@playwright/test'

// add video capturing with in test case file level and file
test.use({video: 'on'});

test('debug Operations',async ({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.screenshot({path: 'testdata/screenshot.png'});  //browser view point screenshot

    
    await page.waitForTimeout(5000);
    await page.screenshot({path: 'testdata/screenshot1.png', fullPage: true});  //full page screenshot
    
    await page.locator('#twotabsearchtextbox').type('Playwright')
    // Keyboard.press() --> single, combination keys

    await page.keyboard.press('Control+A') // Select all text
    await page.keyboard.press('Control+C') // Copy the text
    await page.keyboard.press('Control+V') // Paste the text
 

    // keyboard.down() --> Hold the key down
    await page.keyboard.down('Shift')
    await page.locator('#twotabsearchtextbox').screenshot({path: 'testdata/screenshot2.png'});
    await page.keyboard.up('Shift')

    // Keyboard.up() --> Release the key    
     await page.keyboard.up('Shift');

    // keyboiard scolling
    await page.keyboard.press('PageDown')
    await page.keyboard.press('PageUp')
    await expect(page).toHaveTitle(/Online Shopping/);
    await page.keyboard.press('Enter');
});

