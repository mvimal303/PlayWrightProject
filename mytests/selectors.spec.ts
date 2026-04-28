import {Browser, expect, Locator, Page, test} from '@playwright/test'
import { chromium } from '@playwright/test'


test('selectors use', async()=> {

    const browser:Browser = await chromium.launch({headless:false});
    const page:Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/?route=account/register');

    // id locator
    const firstName:Locator =  page.locator('id=input-firstname');
    const lastName:Locator = page.locator('id=input-lastname');

    await firstName.fill('Vimal');
    await lastName.fill('M');

    //Class 

    const logo = await page.locator('.img-responsive').isEnabled();
    console.log(logo);
    // const Email = await page.locator('.form-control').fill('test@123.com');

    //text
    const header = await page.locator('text=Register Account').isVisible();
    console.log(header)

    //css 
    const password:Locator = await page.locator('css=input#input-password');
    await password.fill('121212');
    const verifyPassword:Locator = await page.locator('css=input[name="telephone"]');
    await verifyPassword.fill('1222222');

    //xpath 

    const checkbox = await page.locator('xpath=//input[@type="checkbox"]').click();


    // await new Promise(() =>{});

});