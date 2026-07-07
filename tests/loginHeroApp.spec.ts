import {test,expect} from '@playwright/test';
test('Verify title',async({page})=>
    {
        await page.goto("https://the-internet.herokuapp.com",{waitUntil:'domcontentloaded',timeout:6000});
        await expect(page).toHaveTitle("The Internet");

    }
);