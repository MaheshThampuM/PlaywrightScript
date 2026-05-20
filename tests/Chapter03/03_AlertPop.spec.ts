import {test,expect} from 'playwright/test'

test('Alert',async({page})=>{


    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
    page.once('dialog',dialog =>{

        dialog.accept();
        console.log('Alert message is : ${dialog.message()}')
    })
    await page.getByText('See an example alert',{exact:true}).click();
    
   

})