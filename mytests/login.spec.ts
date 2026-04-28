import {test, expect, Browser, Page} from '@playwright/test'
import { webkit, chromium, firefox } from '@playwright/test'

test('login test', async()=>{
    const browser:Browser = await chromium.launch({headless:false, channel : 'chrome'});
    const page:Page = await browser.newPage();
    await page.goto("https://letcode.in/login");
    await page.getByPlaceholder('Enter Username').fill('mor_2314');
    await page.getByPlaceholder('Enter Password').fill('83r5^_');
    await page.locator('button:has-text("Login")').click();

    const title = await page.title();
    console.log("Page is Opened " + title);

    await page.screenshot({path: 'homepage1.png'});

    expect(title).toEqual('Login - Fake Store | LetCode with Koushik');
    
    await browser.close();
});