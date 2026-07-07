import{test,expect} from '@playwright/test';

test('add table data', async({page,context})=>
    { 
        await page.goto('https://demoqa.com/webtables',{waitUntil:'load'});
        await page.getByRole('button',{name:'Add'}).click();
        await page.locator('#firstName').fill('neena');
        await page.locator('#lastName').fill('lastname');
        await page.locator('#userEmail').fill('test@gmail.com');
        await page.locator('#age').fill('7');
        await page.locator('#salary').fill('5100.23');
        await page.locator('#department').fill('police');
        await page.getByRole('button',{name:'department'}).click();

    }
);