import{test,expect} from'@playwright/test';
test('file uploadtest',async({page})=>
    {
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded',timeout:30000});
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
        await expect(page.getByRole('heading',{name:'Available Examples'})).toBeVisible();
        await page.getByRole('link',{name:'File Upload'}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/upload',{timeout:30000});
        await expect(page.getByRole('heading',{name:'File Uploader'})).toBeVisible();
        await page.locator('#file-upload').setInputFiles('../datafiles/simpletextfile.txt');
        await page.getByRole('button',{name:'Upload'}).click();
        await expect(page.getByRole('heading',{name:'File Uploaded!'})).toBeVisible();
        await expect(page.locator('#uploaded-files')).toHaveText('simpletextfile.txt');

    }
);