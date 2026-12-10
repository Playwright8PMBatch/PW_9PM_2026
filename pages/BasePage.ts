import {Page} from '@playwright/test'
// super class
export class BasePage{
    readonly page: Page;

    constructor(page:Page){
        this.page = page;
    }

    public async reload(){
        await this.page.reload();
    }

    public async title(){
        await this.page.title();
    }

    public async URL(){
        return this.page.url();
    }
}