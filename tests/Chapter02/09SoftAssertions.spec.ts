import {test,expect} from 'playwright/test'
test('SoftAssertions',async({page})=>{

    console.log("Second test");
    await page.goto('https://www.youtube.com/');
    //visible edit enable empt
    const Ai=await page.getByPlaceholder('Search', {exact:true}).first();
    await expect(Ai).toBeVisible();
    await expect(Ai).toBeEditable();
    await expect(Ai).toBeEnabled();
    //await Ai.fill('Mahesh');
    await expect(Ai).toBeEmpty();

    //URL, title, text, count
    await Ai.fill('Mahesh Thampu M');
    await Ai.press('Enter');
    await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Mahesh+Thampu+M');
    await expect.soft(page).toHaveTitle('Mahesh Thampum M - YouTube');
    await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Mahesh+Thampu+M');
    
})