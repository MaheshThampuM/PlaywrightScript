import {test,expect} from 'playwright/test'

test('First Playwrigth Typescript test',async({page})=>{


    await page.goto('https://www.youtube.com/');
    await page.getByRole('combobox', { name: 'Search' }).fill('Mahesh Thampu M Youtube');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await page.getByRole('link', { name: 'Mahesh Thampu M @' }).first().click();
    await expect(page.locator('#page-header').getByText('Mahesh Thampu M')).toBeVisible();
    
   

})