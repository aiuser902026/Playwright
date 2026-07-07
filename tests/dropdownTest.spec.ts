import{test,expect} from '@playwright/test';

test('dropdown test',async({page})=>
    {
        await page.goto('https://the-internet.herokuapp.com/', {waitUntil:'domcontentloaded', timeout:30000} );
        await expect(page).toHaveTitle('The Internet');
        await expect(page.getByRole('heading',{name:'Welcome to the-internet'})).toBeVisible();
        await page.getByRole('link',{name:'Dropdown'}).click();
        await expect(page).toHaveURL('https://the-internet.herokuapp.com/dropdown');
        const optionSelection= page.locator('#dropdown');
        await optionSelection.selectOption({value:'2'});
        await expect(optionSelection).toHaveValue('2');            
        const optionSelection2=await page.getByRole('combobox');
        await expect(optionSelection2).toHaveValue('2');
        await page.getByRole('link',{name:'click here'}).click();
        
    }
);