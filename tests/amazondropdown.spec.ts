import {test,expect} from '@playwright/test'

const URL = 'https://www.amazon.in/'

test.describe("Native Dropdown list Operations", ()=>{
    test("Amazon Dropdownlist count", async({page})=>{
        await page.goto(URL);

        // focus the dropdown:
        const amzdrop =  page.locator('#searchDropdownBox');
        const amzlistitem = amzdrop.locator('option');

        console.log('the count of amazonlist items:',await amzlistitem.count());

        console.log('the count is:',await page.locator('#searchDropdownBox option').count());

        const amzlisttextcontent = await amzlistitem.allTextContents();
        console.log(amzlisttextcontent);
    });

    test("Select Option From the Dropdown", async({page})=>{
        await page.goto(URL);
        // Select Option dropdown:
        await page.locator('#searchDropdownBox').selectOption('Books');
    
        // Lable select option
        await page.locator('#searchDropdownBox').selectOption({label:'Baby'});

        // Index (not recommended)
        await page.locator('#searchDropdownBox').selectOption({index: 10}); //index starts with  0
        
        // Value Attribute (DOM)
        await page.locator('#searchDropdownBox').selectOption({value: 'value="search-alias=mi"'}); 
        });
       
    test("MultiSelect Dropdown", async({page})=>{
        await page.goto('https://obstaclecourse.tricentis.com/Obstacles/94441/retry');

        // Select Option dropdown:
        await page.locator('#multiselect').selectOption('Functional testing');
    
        // Lable select option
        await page.locator('#multiselect').selectOption({label:'Unit testing'});

        // Index (not recommended)
        await page.locator('#multiselect').selectOption({index: 3}); //index starts with  0
        
        // get the count
        console.log(await page.locator('#multiselect option').count());
        
    });
        
    
});

test.describe("Custom Dropdown list Operations", ()=>{
    test("google search auto suggestion", async({page})=>{
        await page.goto('https://www.google.com/?zx=1794931474866');
        await page.locator('[name="q"]').click();
        await page.locator('[name="q"]').fill('word');

        // auto suggstions:
        await page.getByRole('option', {name:'word to pdf converter online free'}).click();
    });

    test("Dependent Dropdown", async({page})=>{
        await page.goto('https://demowebshop.tricentis.com');

        // click on Books and add item into cart:
        await page.getByRole('link', {name: 'Books'}).first().click();
        await page.getByRole('button', {name:'Add to cart'}).first().click();
        await page.locator('.ico-cart').first().click();


        const countrycount = await page.locator('#CountryId option').count();
        console.log(countrycount);

        await page.locator('#CountryId').selectOption('United States');

        await page.locator('#StateProvinceId').selectOption('Alaska');
    });

    // Assignment Mouse Over Dropdown
});