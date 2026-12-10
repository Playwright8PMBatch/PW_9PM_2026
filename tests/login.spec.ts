import{expect} from '@playwright/test'
import {loginPage} from '../pages/loginPage'
import { ExcelReader } from '../utils/ExcelReader';
import { CsvError } from 'csv-parse/browser/esm';
import { CsvReader } from '../utils/CsvReader';
import { JSONReader } from '../utils/Json';
import {test} from '../fixtures/cutomfixture'

const data = ExcelReader.readExcel('testdata/DWS.xlsx', 'Sheet1');

test("Enter login details", async({page})=>{
    const login = new loginPage(page);
    
    await login.navigate();
    await login.reload();

    const testData = data.find(row => row.Testcase_ID === 'DWS001_LoginScenario');

    console.log(testData);

    await login.EnterLoginDetails(testData);
});


test("Retrive data from CSV file", async({page})=>{
        const login = new loginPage(page);

        const data = CsvReader.readCsv<LoginData>(
            'testdata/DWS.csv'
        );

        const row = data.find(item => item.Testcase_ID === 'DWS001_LoginScenario');
    console.log(row);
    await login.navigate();
    await login.reload();
    await login.EnterLoginDetails(row)

    await page.waitForTimeout(5000);
});


test("Retrive data from JSON file", async({page})=>{
        const login = new loginPage(page);

        const data = JSONReader.readJSON<LoginData>(
            'testdata/DWS.json'
        );
        console.log(data[0]);
        console.log(data[2]);

    await login.navigate();
    await login.reload();
    await login.EnterLoginDetails(data[0]);

    await page.waitForTimeout(5000);
});

test("Custom Fixtures info", async({page, loginPage})=>{
        const data = JSONReader.readJSON<LoginData>(
            'testdata/DWS.json'
        );
        console.log(data[0]);
        console.log(data[2]);

    await loginPage.navigate();
    await loginPage.reload();
    await loginPage.EnterLoginDetails(data[0]);

    await page.waitForTimeout(5000);
});

test("Retrive data from JSON", async({page})=>{
        const login = new loginPage(page);

        const data = JSONReader.readJSON<LoginData>(
            'testdata/DWS.json'
        );
        console.log(data[0]);
        console.log(data[2]);

    await login.navigate();
    await login.reload();
    await login.EnterLoginDetails(data[0]);

    await page.waitForTimeout(5000);
});