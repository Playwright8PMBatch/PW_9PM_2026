// table Operations
import {test, expect} from '@playwright/test'
test.beforeEach("add items to the cart", async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/cart');
        // click on Books and add item into cart:
        await page.getByRole('link', {name: 'Books'}).first().click();

        const addtocart = await page.getByRole('button', {name:'Add to cart'}).count();
        console.log("the count of add to carts ",addtocart);

        for(let i=0; i< addtocart; i++){
            await page.getByRole('button', {name:'Add to cart'}).nth(i).click();
            await page.waitForTimeout(2000);
        }
        
         await page.locator('.ico-cart').first().click();
    });
test.describe("native tables", ()=>{
    test("tables Navigation and capture the count of the table rows",async({page})=>{       
        // table Operations:
        const table = page.locator('.cart');
        const thead = table.locator('thead');
        const tbody = table.locator('tbody');
        const rows = tbody.locator('tr');

        // count of table body rows:
        console.log('the rowcount',await rows.count());
    });

    test("click on checkbox", async({page})=>{
        const table = page.locator('.cart');
        const thead = table.locator('thead');
        const tbody = table.locator('tbody');
        const rows = tbody.locator('tr');

        // cell count
        console.log("number cell", await rows.locator('td').count());
        await rows.locator('td').first().click();

        // click on second row checkbox
        await rows.nth(1).locator('td').first().click();

        await rows.nth(1).locator('td').locator('[type="checkbox"]').click();

    });

    test("capture the text", async({page}) =>{
        const table = page.locator('.cart');
        const thead = table.locator('thead');
        const tbody = table.locator('tbody');
        const rows = tbody.locator('tr');

        // capture header text
        let headernames = await thead.allInnerTexts();
        let headecontent = await thead.allTextContents();
        console.log('All InnertextContents',headernames);
        console.log('All textcontents',headecontent);

        console.log(await thead.innerText());
        console.log(await thead.textContent());
    });

    test.only("Enter Qty ", async({page}) =>{
        const table = page.locator('.cart');
        const thead = table.locator('thead');
        const tbody = table.locator('tbody');
        const rows = tbody.locator('tr');

        // Enter Qty:
        await rows.nth(1).locator('td').locator('.qty-input').fill('5');
    });

  test.only("all checkboxes & Qty Enter & Capture the product name ", async({page}) =>{
        const table = page.locator('.cart');
        const thead = table.locator('thead');
        const tbody = table.locator('tbody');
        const rows = tbody.locator('tr');

        let rowcount = await rows.count()
        // Enter Qty:
        await rows.nth(1).locator('td').locator('.qty-input').fill('5');

        for(let i=0; i<rowcount; i++){
            await rows.nth(i).locator('[type="checkbox"]').check();
            await rows.nth(i).locator('.qty-input').fill('5');
            let productName = await rows.nth(i).locator('.product-name').innerText();
            console.log(productName);
        }
        await page.waitForTimeout(8000);
    });

    // Assignment: Capture the Price, capture the Qty || validate the Total amount
    // Orange HRM Div Tables
    
});