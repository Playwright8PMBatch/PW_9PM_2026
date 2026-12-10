import {test, expect} from '@playwright/test'

test.beforeAll('registration', async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // Click on Register 
    await page.getByRole('link', {name: 'Register'}).click();

    // Verify Signup Page 
    const signup = page.getByRole('heading', {name: 'Signing up is easy!'});
    await expect.soft(signup).toHaveText('Signing up is easy!');
    await expect.soft(page.getByRole('heading', {name: 'Signing up is easy!'})).toHaveText('Signing up is easy!')

    // Enter Regisration Details
    await page.locator('[name="customer.firstName"]').fill("Anusha");
    await page.locator('[name="customer.lastName"]').fill("Trainer");
    await page.locator('[name="customer.address.street"]').fill("Hyderabad");
    await page.locator('[name="customer.address.city"]').fill("Hyd");
    await page.locator('[name="customer.address.state"]').fill("Telangana");
    await page.locator('[name="customer.address.zipCode"]').fill("180833");
    await page.locator('[name="customer.phoneNumber"]').fill("9898989898");
    await page.locator('[name="customer.ssn"]').fill("1234");
    await page.locator('[name="customer.username"]').fill("Anu_Tri_124");
    await page.locator('[name="customer.password"]').fill("Anusha123");
    await page.locator('[name="repeatedPassword"]').fill("Anusha123");
    await page.locator('[value="Register"]').click();

    // Verify Register success message
    const newuser = page.getByRole('heading', {name:/Welcome/});
    await expect(newuser).toBeVisible();
    const account = page.getByText('Your account was created successfully. You are now logged in.');
    await expect(account).toBeVisible();

    // click on Logout
    await page.getByRole('link', {name:'Log Out'}).click();
});
test.beforeEach("Login Flow", async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.locator('[name="username"]').fill('Anu_Tri_124');
    await page.locator('[name="password"]').fill('Anusha123');
    await page.locator('[value="Log In"]').click();
});

test.describe('Parabank Account Flow', ()=>{
    test("Parabank Registration",{tag:'@smoke'}, async({page})=>{
    // // Open Url
    // await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // Click on Register 
    await page.getByRole('link', {name: 'Register'}).click();

    // Verify Signup Page 
    const signup = page.getByRole('heading', {name: 'Signing up is easy!'});
    await expect.soft(signup).toHaveText('Signing up is easy!');
    await expect.soft(page.getByRole('heading', {name: 'Signing up is easy!'})).toHaveText('Signing up is easy!')

    // Enter Regisration Details
    await page.locator('[name="customer.firstName"]').fill("Anusha");
    await page.locator('[name="customer.lastName"]').fill("Trainer");
    await page.locator('[name="customer.address.street"]').fill("Hyderabad");
    await page.locator('[name="customer.address.city"]').fill("Hyd");
    await page.locator('[name="customer.address.state"]').fill("Telangana");
    await page.locator('[name="customer.address.zipCode"]').fill("180833");
    await page.locator('[name="customer.phoneNumber"]').fill("9898989898");
    await page.locator('[name="customer.ssn"]').fill("1234");
    await page.locator('[name="customer.username"]').fill("Anu_Tri_124");
    await page.locator('[name="customer.password"]').fill("Anusha123");
    await page.locator('[name="repeatedPassword"]').fill("Anusha123");
    await page.locator('[value="Register"]').click();

    // Verify Register success message
    const newuser = page.getByRole('heading', {name:/Welcome/});
    await expect(newuser).toBeVisible();
    const account = page.getByText('Your account was created successfully. You are now logged in.');
    await expect(account).toBeVisible();

    // // click on Logout
    // await page.getByRole('link', {name:'Log Out'}).click();
});

test("login Flow",{tag:'@smoke'}, async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.locator('[name="username"]').fill('Anu_Tri_124');
    await page.locator('[name="password"]').fill('Anusha123');
    await page.locator('[value="Log In"]').click();
});

test('Open New Account',{tag: '@E2E'},async({page})=>{

    // Create New Account
    await page.getByRole('link',{name: 'Open New Account'}).click();

    await expect.soft(page.getByRole('heading', {name: 'Open New Account'})).toBeVisible();
    await page.locator('select#type').selectOption('SAVINGS');
    await page.locator('#fromAccountId').selectOption('13344');
    await page.getByRole('button', {name: 'Open New Account'}).click();

    await expect.soft(page.getByRole('heading', {name:'Account Opened!'})).toHaveText('Account Opened!');
    await expect.soft(page.getByText('Congratulations, your account is now open.')).toBeVisible();
    await expect.soft(page.getByText('Your new account number:')).toBeVisible();
    const newAccountID = page.locator('#newAccountId');
    console.log('New Account ID:', newAccountID);
});
    test('Fund Trasfer Account',{tag: '@E2E'},async({page})=>{});
    test('Account Overview',{tag: '@E2E'},async({page})=>{});
});

test.afterEach('logout',async({page})=>{
    // click on Logout
    await page.getByRole('link', {name:'Log Out'}).click();
})



