import {test, chromium} from '@playwright/test';

test('URL launch test', async () => {

    let browser = await chromium.launch({headless: false});

    try{
    let page = await browser.newPage();
    await page.goto("https://demoqa.com/automation-practice-form");
    await 
    }catch(e){
        await browser.close();
        console.log(e);
    }

});