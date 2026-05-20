import {test,expect} from 'playwright/test'

test('Locators test',async({page})=>{


 //await page.goto('https://github.com/MaheshThampuM');
 await page.goto(' https://www.youtube.com/user/1997mtm');


 //get by role
 // await page.getByRole('link',{name:'Sign in'}).click();

  //get by all test
  //await page.getByAltText('https://avatars.githubusercontent.com/u/69462824?v=4').click();

  //get by text

  //await page.getByText("Sign up").first().click();

  //get by place holder x path and css selector
  //await page.getByPlaceholder('Search').fill('Master');
 // await page.locator('xpath=//input[@name="search_query"}').fill('Mahesh');


    
   

})