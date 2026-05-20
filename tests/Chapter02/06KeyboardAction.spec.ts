import {test,expect} from 'playwright/test'

test('Keyboard',async({page})=>{


    await page.goto('https://www.youtube.com/');
    await page.getByRole('combobox', { name: 'Search' }).fill('Mahesh Thampu M Youtube');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  
    
   

})