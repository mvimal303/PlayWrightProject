import test, {webkit, chromium, Browser, Page, expect} from '@playwright/test'


test('Mouse Hover', async()=>{

    const browser:Browser = await chromium.launch();
    const page:Page = await browser.newPage();
    await page.goto('https://www.spicejet.com/');

    await page.getByText('Add-ons').first().hover();
    await page.getByText('SpiceMax').first().click();


    const logo = await page.locator('text=spicejet_logo').isEnabled();
    console.log(logo)

    
});
