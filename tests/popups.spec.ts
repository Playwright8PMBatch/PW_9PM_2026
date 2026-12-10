import {test,expect} from '@playwright/test'

// Java Script Alerts   | page.on() --> lister
test('approach 1- javascript alrert', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.accept();
    });

    // click on JS Alert
    await page.getByRole('button', {name: 'Click for JS Alert'}).click();
});


// Java Script Alerts   | page.on() --> lister
test('approach -2 javascript alrert ', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    await Promise.all([
        page.waitForEvent('dialog').then(async dialog =>{
                            console.log(dialog.type());
                            console.log(dialog.message());
                            await dialog.accept();     //click on OK Button
                            // await dialog.dismiss();     //click on cancle
        }),
        await page.getByRole('button', {name: 'Click for JS Confirm'}).click()
        ]);
});


test('approach -3 javascript alrert with text ', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    await Promise.all([
        page.waitForEvent('dialog').then(async dialog =>{
                            console.log(dialog.type());
                            console.log(dialog.message());
                            await dialog.accept("AUtoamtion Engineer");     //click on OK Button
                            
        }),
        await page.getByRole('button', {name: 'Click for JS Prompt'}).click()
        ]);
});

test('Page On javascript alrert with text ', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    
    page.on('dialog', async(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.getByRole('button', {name: 'Click for JS Alert'}).click();

    await page.getByRole('button', {name: 'Click for JS Confirm'}).click()

    await page.getByRole('button', {name: 'Click for JS Prompt'}).click()

});

test('Page Once javascript alrert with text ', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    
    page.once('dialog', async(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.getByRole('button', {name: 'Click for JS Alert'}).click();

    await page.getByRole('button', {name: 'Click for JS Confirm'}).click()

    await page.getByRole('button', {name: 'Click for JS Prompt'}).click()

});

test('conditions javascript alrert with text ', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    
    page.on('dialog', async(dialog)=>{
        console.log(dialog.type());
        console.log(dialog.message());

        if(dialog.type() === 'alert'){
            await dialog.accept();
        } 
        else if(dialog.type() === 'confirm'){
            await dialog.dismiss();
        }
        else if(dialog.type() === 'prompt'){
             await dialog.accept("Automation Engineer");
        }
        
    });

    await page.getByRole('button', {name: 'Click for JS Alert'}).click();
    await expect(page.getByText('You successfully clicked an alert')).toBeVisible();
    await page.getByRole('button', {name: 'Click for JS Confirm'}).click()
    await expect(page.getByText('You clicked: Cancel')).toBeVisible();
    await page.getByRole('button', {name: 'Click for JS Prompt'}).click()
    await expect(page.getByText('You entered: Automation Engineer')).toBeVisible();
});