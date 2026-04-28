import test, {webkit, chromium, Browser, Page, expect} from '@playwright/test'


test('get by role locator', async()=>{

    const browser:Browser = await chromium.launch();
    const page:Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/?route=account/register');

    const visible = await page.getByRole('heading',{name : 'Register Account'}).isVisible();
    console.log(visible);
    expect(!visible).toBeFalsy();

    const yesNo = await page.getByRole('radio', {name : 'Yes'});

    if(yesNo){
        expect("Radion is visible")
        console.log("Radion is visible")
    }else{
        expect("Radion is Not visible");
        console.log("Radion is Not visible")
    }
});