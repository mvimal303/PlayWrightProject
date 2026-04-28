import test, {webkit, chromium, Browser, Page, expect} from '@playwright/test'


test('Drag and Drop', async()=>{

    const browser:Browser = await chromium.launch();
    const page:Page = await browser.newPage();
    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html');

    //single :

    await page.locator('#draggable').dragTo(page.locator('#droppable'));

    await page.waitForTimeout(15000);
});
