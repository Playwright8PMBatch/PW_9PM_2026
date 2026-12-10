    // Keyboard Operations
    import {test,expect} from '@playwright/test'

    test('Keyboard Operations',async ({page})=>{
        await page.goto('https://www.amazon.in/')
        await page.locator('#twotabsearchtextbox').type('Playwright')
        // Keyboard.press() --> single, combination keys

        await page.keyboard.press('Control+A') // Select all text
        await page.keyboard.press('Control+C') // Copy the text
        await page.keyboard.press('Control+V') // Paste the text
    

        // keyboard.down() --> Hold the key down
        await page.keyboard.down('Shift')
        await page.locator('#twotabsearchtextbox').type(' is awesome')
        await page.keyboard.up('Shift')

        // Keyboard.up() --> Release the key    
        await page.keyboard.up('Shift');

        // keyboiard scolling
        await page.keyboard.press('PageDown')
        await page.keyboard.press('PageUp')
        await page.keyboard.press('Enter')
        await expect(page).toHaveTitle(/Online Shopping/)
    });

