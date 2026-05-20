import {test,expect} from 'playwright/test'

test.beforeAll(async()=>{
    console.log('Running before All')
});

test.afterAll(async()=>{
    console.log('Running after All')
});

test('Test1',async({page})=>{

    console.log("first test");
    await page.goto('https://www.youtube.com/');
    await page.getByRole('combobox', { name: 'Search' }).fill('Mahesh Thampu M Youtube');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await page.getByRole('link', { name: 'Mahesh Thampu M @' }).first().click();
    await expect(page.locator('#page-header').getByText('Mahesh Thampu M')).toBeVisible();
})

test('Test2',async({page})=>{

    console.log("Second test");
    await page.goto('https://www.youtube.com/');
    await page.getByRole('combobox', { name: 'Search' }).fill('Mahesh Thampu M Youtube');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    await page.getByRole('link', { name: 'Mahesh Thampu M @' }).first().click();
    await expect(page.locator('#page-header').getByText('Mahesh Thampu M')).toBeVisible();
    
   

})