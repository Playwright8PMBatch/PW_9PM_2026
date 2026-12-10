import {test, expect} from '@playwright/test'

test("Verify the title of the web page", async({page})=>{
     await page.goto('https://www.saucedemo.com/');
     await expect(page).toHaveTitle('Swag Labs');
     console.log(page);
});

test("Amazon Search Flow", async({page})=>{
     await page.goto('https://www.amazon.in/');

     // Enter Hp laptops in Searbox:
     await page.getByPlaceholder('Search Amazon.in').fill('HP laptops');

     // click on TOdays Deals
     await page.getByText("Today's Deals").click();
     await page.getByText('Search Amazon.in').fill('HP laptops');
});

// Soft assertions 
const softexcpet = expect.configure({soft:true});

test("SAP login", async({page})=>{
     await page.goto('https://my426318.s4hana.cloud.sap/ui?sap-language=EN&help-mixedLanguages=false&help-autoStartTour=PR_28A0E50CC77DAF91#Launchpad-openFLPPage?pageId=Z_TRIAL_SALES&spaceId=Z_TRIAL_SALES');

     await expect.soft(page.getByAltText('logo1')).toBeVisible();
     await expect.soft(page.getByRole('heading', {name:'Sign In'})).toBeVisible();
     
     await page.getByLabel('Email, User ID or Login Name').fill("anusha@nextitcareer.com");
     await page.getByRole('button',{name:'Continue'}).click();

     // Enter Password
     await page.getByLabel('Password').fill('Anusha@123');
     await page.getByRole('button',{name:'Continue'}).click();

});

// CSS-id 
test("Swag labs login", async({page})=>{
     await page.goto('https://www.saucedemo.com/')
     await page.locator('#user-name').fill('standard_user');
     await page.locator('#password').fill('secret_sauce');
     await page.locator('#login-button').click();
});

// XPATH: attr
test("Swag labs login XPath ", async({page})=>{
     await page.goto('https://www.saucedemo.com/')
     await page.locator('//*[@id = "user-name"]').fill('standard_user');
     await page.locator('//*[@id = "password"]').fill('secret_sauce');
     await page.locator('//*[@id= "login-button"]').click();
});



