import test, {webkit, chromium, Browser, Page, expect} from '@playwright/test'


test('TYpe sequentially ', async()=>{

    const browser:Browser = await chromium.launch();
    const page:Page = await browser.newPage();
    await page.goto('https://flipkart.com/');

    await page.locator('(//div[@class="Afujtw"]//input)[1]').pressSequentially("macbook", {delay : 500});

    await page.waitForTimeout(5000);

});
