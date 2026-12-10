// Dialog  || certification Pop
import {test, expect} from '@playwright/test'

// test.beforeEach("add items to the cart", async({page})=>{
//     await page.goto('https://demowebshop.tricentis.com/cart');
//         // click on Books and add item into cart:
//         await page.getByRole('link', {name: 'Books'}).first().click();

//         const addtocart = await page.getByRole('button', {name:'Add to cart'}).count();
//         console.log("the count of add to carts ",addtocart);

//         for(let i=0; i< addtocart; i++){
//             await page.getByRole('button', {name:'Add to cart'}).nth(i).click();
//             await page.waitForTimeout(2000);
//         }
//          await page.locator('.ico-cart').first().click();
//     });

// test('dialog boxes', async({page})=>{
//     await page.getByRole('button', {name: "Checkout"}).click();

//     const termsOfService = page.getByRole('dialog');

//     await expect(termsOfService).toBeVisible();

//     await termsOfService.locator('.ui-button-text').click();

//     await page.waitForTimeout(5000);
// });

test("Basic Authentication", async({page})=>{

    await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');

    await expect(page.getByText('Congratulations! You must have the proper credentials.')).toBeVisible();

});

test("Basic Authentication using context", async({browser})=>{
    const context = await browser.newContext({httpCredentials:{
                                            username:'admin',
                                            password:'admin'
                                            }
                                        });

    const page = await context.newPage()
    await page.goto('https://the-internet.herokuapp.com/basic_auth');
    await expect(page.getByText('Congratulations! You must have the proper credentials.')).toBeVisible();
});

test.only("Global http cred", async({page})=>{
    console.log(process.env.AUTH_USER);
    console.log(process.env.AUTH_PASS);
    await page.goto('https://the-internet.herokuapp.com/basic_auth');
    await expect(page.getByText('Congratulations! You must have the proper credentials.')).toBeVisible();
})