import {test, expect, Browser, Page, chromium, BrowserContext} from '@playwright/test'
import { webkit } from '@playwright/test'


test('browser context', async()=>{

    const browser:Browser = await chromium.launch({headless: false});

    const browserContext1:BrowserContext = await browser.newContext();
    const page1:Page = await browserContext1.newPage();

    const browserContext2:BrowserContext = await browser.newContext();
    const page2:Page = await browserContext2.newPage();
    
    page1.goto("https://naveenautomationlabs.com/opencart/?route=account/login");
    const email1 = await page1.locator('#input-email').fill('pwtest@opencart.com');
    const password1 = await page1.locator('#input-password').fill('playwright@123');
    const button1 = await page1.locator("[type='submit']").click();

    const title1 = await page1.title();
    console.log("Opened " + title1);

    expect(title1).toContain('Account Login');
    
    page2.goto("https://naveenautomationlabs.com/opencart/?route=account/login");
    const email2 = await page2.locator('#input-email').fill('userpw@pw.com');
    const password2 = await page2.locator('#input-password').fill('Test@123');
    const button2 = await page2.locator("[type='submit']").click();

    const title2 = await page2.title();
    console.log("Opened " + title2);

    expect(title2).toContain('My Account');
    
    await browserContext1.close();
    await browserContext2.close();

    await browser.close();

    //  await new Promise(() =>{});

});