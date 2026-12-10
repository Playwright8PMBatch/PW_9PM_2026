import {test, expect} from '@playwright/test'

test("upload file", async({page})=>{
    await page.goto('https://smallpdf.com/word-to-pdf');

    const [filechooser] = await Promise.all([
                                page.waitForEvent('filechooser'),
                                await page.getByText('Choose Files').click()
                            ]);

    await filechooser.setFiles('testdata/R2.docx')
    
});

test("uploadfile setinput", async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.locator('#file-upload').setInputFiles('testdata/R2.docx');

    await page.locator('#file-submit').click();
});

test.only('download file', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download');

    const [downloadfile] = await Promise.all([
             page.waitForEvent('download'),
             page.getByRole('link', {name: 'sample.pdf'}).click({timeout:2000})
    ])
    console.log('the Type of DownloadFile', downloadfile);

    await downloadfile.saveAs('testdata/sample.pdf');

    const filename = downloadfile.suggestedFilename();
    console.log("the file name", filename);  
        await page.waitForTimeout(5000);
});
