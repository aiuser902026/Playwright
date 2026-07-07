import {test, expect} from '@playwright/test';
import { TIMEOUT } from 'node:dns';
test('dynamic content load case', async({page})=>
    {
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded',timeout:30000});
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
        await expect(page).toHaveTitle('The Internet');
        await expect(page.getByRole('heading',{name:'Welcome to the-internet'})).toBeVisible();
        await page.getByRole('link',{name:'Dynamic Loading'}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_loading');
        await expect(page.getByRole('heading',{name:'Dynamically Loaded Page Elements'})).toBeVisible();
        await page.getByRole('link',{name:'Example 1: Element on page that is hidden'}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_loading/1');
        await expect(page.getByRole('heading',{name:'Dynamically Loaded Page Elements'})).toBeVisible();
        await page.getByRole('button',{name:'Start'}).click();
        await page.getByText('Hello World!').waitFor({state:'visible'});
      await expect(page.getByText('Hello World!')).toHaveText('Hello World!');
       // await expect(page.getByText('Hello World!')).toBeVisible({timeout:30000});

        });



    