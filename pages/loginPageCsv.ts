import {Page, Locator} from '@playwright/test'
import {BasePage} from '../pages/BasePage'
import { CsvReader } from '../utils/CsvReader';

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

    async EnterLoginDetails(data: LoginData){
        await this.Email.fill(data.Email);
        await this.Password.fill(data.Password);
        await this.loginbtn.click();
    }
}