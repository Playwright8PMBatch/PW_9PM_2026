import {Page, Locator} from '@playwright/test'
import {BasePage} from '../pages/BasePage'
import { CartPage } from '../pages/cartPage';
import {ExcelReader} from '../utils/ExcelReader'
import dotenv from 'dotenv'
// element locators 

export interface LoginData{
    Testcase_ID:string,
    Email:string,
    Password:string,
}
export class loginPage extends BasePage{
    // properties 
    readonly page:Page;
    readonly Email:Locator;
    readonly Password:Locator;
    readonly loginbtn:Locator;

    constructor(page:Page){
        super(page);
        this.page = page;
        this.Email = page.getByLabel('Email:');
        this.Password = page.getByLabel('Password:');
        this.loginbtn = page.getByRole('button', {name:'Log in'});
    }

    // methods
    async navigate(){
        await this.page.goto('https://demowebshop.tricentis.com/login');
    }

    async EnterLoginDetails(){
        await this.Email.fill(process.env.DEMO_EMAIL);
        console.log(process.env.DEMO_EMAIL);
        await this.Password.fill(process.env.DEMO_PASSWORD);
        console.log(process.env.DEMO_PASSWORD)
        await this.loginbtn.click();
    }
}