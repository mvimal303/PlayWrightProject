import {test, expect, Browser, Page} from '@playwright/test'
import {webkit, chromium} from '@playwright/test'


test('auth test', async()=>{

    const browser:Browser = await chromium.launch();
    const page:Page = await browser.newPage();

    const username = 'admin';
    const password = 'admin';
    page.setExtraHTTPHeaders({Authorization : createAuth(username, password)})
    await page.goto('https://the-internet.herokuapp.com/basic_auth');

});

function createAuth(username:any, password:any){
    return  'Basic' + btoa(username+' : '+password);
}
