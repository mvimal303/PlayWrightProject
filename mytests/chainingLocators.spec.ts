import test, {webkit, chromium, Browser, Page, expect} from '@playwright/test'


test('chaining locator', async()=>{

    const browser:Browser = await chromium.launch();
    const page:Page = await browser.newPage();
    await page.goto('https://orangehrm.com/30-day-free-trial');

    const name = await page.locator('form#Form_getForm >> #Form_getForm_Name').fill('Vimal');
    // console.log(name);
    const submit = await page.locator('form#Form_getForm >> #Form_getForm_action_submitForm').click();
    
});