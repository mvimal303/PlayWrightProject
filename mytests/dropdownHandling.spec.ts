import test, {webkit, chromium, Browser, Page, expect} from '@playwright/test'


test('Drodown Handling', async()=>{

    const browser:Browser = await chromium.launch();
    const page:Page = await browser.newPage();
    await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr');

    const countryDropdonw = 'select#Contact_CountryCode';

    // await page.selectOption(countryDropdonw, {label : 'Australia'});
    // await page.selectOption(countryDropdonw, {index : 10});
    // const value = await page.selectOption(countryDropdonw, {value : 'IN'});
    // console.log(value);

    const allOptions = await page.$$(countryDropdonw + ' > option');

    console.log(allOptions.length);

    for(const e of allOptions){
        const text = await e.textContent();
        console.log(text); 
    }
    // console.log(allOptions);
    // await page.waitForTimeout(15000);
});