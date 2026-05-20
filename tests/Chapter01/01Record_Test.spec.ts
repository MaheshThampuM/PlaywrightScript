import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await test.step('Navigating to url',async()=>{

  })
  await page.goto('https://github.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await test.step('Click sign in',async()=>{
    
  })
  
  await page.getByRole('textbox', { name: 'Username or email address' }).click();
  
  await page.getByRole('textbox', { name: 'Username or email address' }).fill('testers');
   await test.step('ENtered username',async()=>{
    
  })
  

  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('tester123');
   await test.step('ENtered password',async()=>{
    
  })
  
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
   await test.step('Clicked Sign in',async()=>{
    
  })
  
  await expect(page.getByRole('alert')).toContainText('This account does not support password sign-in, please try another sign-in method or account recovery.');
});