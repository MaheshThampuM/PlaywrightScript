import {test,expect} from 'playwright/test'
test('DrapDropdownlist',async({page})=>{

    console.log("Second test");

    const frame=page.frameLocator('[class="demo-frame"]');
    await page.goto('https://jqueryui.com/droppable/');
    const drag=frame.locator('[id="draggable"]');
    const drop=frame.locator('[id="droppable"]');
    await drag.dragTo(drop);
    

})