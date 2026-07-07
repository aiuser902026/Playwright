import{test,expect} from '@playwright/test';

test('jaavscriptalert test',async({page})=>
    {
        await page.goto('https://the-internet.herokuapp.com/', {waitUntil:'domcontentloaded', timeout:30000} );
        await expect(page).toHaveTitle('The Internet');
        await expect(page.getByRole('heading',{name:'Welcome to the-internet'})).toBeVisible();
        await page.getByRole('link',{name:'JavaScript Alerts'}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/javascript_alerts',{timeout:30000});
        await expect(page.getByRole('heading',{name:'JavaScript Alerts'})).toBeVisible();
        let dialogmessage='';

//set up listener to see if a js alert pops up
page.on('dialog',async(dialog)=>
    {
        
        console.log('dialog type:',dialog.type());
dialogmessage=dialog.message();
console.log(dialogmessage);
        if(dialog.type()=='alert')
        {
               await dialog.accept();//clicks ok button
               }
else if(dialog.type()=='confirm')
{
    await dialog.dismiss();
}
else if(dialog.type()=='prompt')
{
    await dialog.accept('hello');
}

        });
                await page.getByRole('button',{name:'Click for JS Alert'}).click();                          
                await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
                await page.getByRole('button',{name:'Click for JS Confirm'}).click();
                await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
                await page.getByRole('button',{name:'Click for JS Prompt'}).click();
                await expect(page.locator('#result')).toHaveText('You entered: hello');          


        
});





    
    
    
    
   