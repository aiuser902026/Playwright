import{test,expect} from'@playwright/test';
test('iframe test',async({page})=>
    {
        await page.goto('https://the-internet.herokuapp.com/',{waitUntil:'domcontentloaded'});
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
        await page.getByRole('link',{name:'Frames',exact:true}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/frames'); 
        await page.getByRole('link',{name:'iFrame'}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/iframe');
        const iframe=page.frameLocator('#mce_0_ifr');
        await expect(iframe.locator('#tinymce')).toHaveText('Your content goes here.'); 
    
    
    
    });