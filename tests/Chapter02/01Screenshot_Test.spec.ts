import { test, expect } from '@playwright/test';

test('Screenshots', async ({ page }) => {
  await page.goto('https://www.youtube.com/@maheshthampum');
//Element Screenshot
await page.locator('#page-header-container').screenshot({path :'./Screenshots/ElementSc.png'})
//Page ScreenShot
await page.screenshot({path :'./Screenshots/ElementSc1.png'})
//FullPageScreenshots
await page.screenshot({path :'./Screenshots/ElementSc2.png',fullPage:true})
})

