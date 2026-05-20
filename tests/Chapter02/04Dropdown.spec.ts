import {test,expect} from 'playwright/test'
test('Dropdownlist',async({page})=>{

    console.log("Second test");
    await page.goto('https://practice.expandtesting.com/dropdown#google_vignette');
    //await page.getByText('Create new account').click();
    await page.locator('#dropdown').selectOption('1');    
    await page.locator('#elementsPerPageSelect').selectOption('100');   
    await page.locator('#country').selectOption('YE');   
   

})