import {test,expect} from 'playwright/test'
test('Datepicker',async({page})=>{

    console.log("Second test");
    await page.goto('https://jqueryui.com/datepicker/');

    const frame=page.frameLocator('[class="demo-frame"]');
    //Hardcoded
   //await frame.locator('[id="datepicker"]').fill('01/15/2027')
   //await page.screenshot({path :'./Screenshots/Date.png'})
    //Dynamic
    await frame.locator('[id="datepicker"]').click();
    await frame.locator('[class=" ui-datepicker-week-end ui-datepicker-days-cell-over  ui-datepicker-today"]').click();
    await page.screenshot({path :'./Screenshots/Date.png'})


    

})