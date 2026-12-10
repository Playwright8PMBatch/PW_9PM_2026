import {test as base} from '@playwright/test'
import {loginPage} from '../pages/loginPage'

type Myfixture = {
    loginPage: loginPage;
    // addtocart: addToCart;
    // 
}
export const test = base.extend<Myfixture>({
    loginPage: async({page}, use)=>{
        const login = new loginPage(page);
        await use(login)
    }
})