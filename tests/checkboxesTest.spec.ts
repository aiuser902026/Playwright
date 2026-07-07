import{test,expect} from  '@playwright/test';
test('checkboxes test',async({page})=>
    {
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded',timeout:30000});
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
        await page.getByRole('link',{name:'Checkboxes'}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/checkboxes');
        const checkboxes= page.locator('form#checkboxes');
        const checkbox1=  checkboxes.locator('input[type="checkbox"]').nth(0);
        const checkbox2= checkboxes.locator('input[type="checkbox"]').nth(1);
        checkbox1.check();
        checkbox2.uncheck();
        await expect(checkbox1).toBeChecked();
        await expect(checkbox2).not.toBeChecked();
       

    });