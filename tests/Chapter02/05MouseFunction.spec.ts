import { test, expect } from 'playwright/test'
test('Mouse Actions', async ({ page }) => {

    await page.goto('https://www.youtube.com/results?search_query=mahesh+thampu+m');
    //await page.getByRole('link', { name: 'Mahesh Thampu M @' }).click({button:'left'});
    //await page.getByRole('link', { name: 'Mahesh Thampu M @' }).click({button:'middle'});
    //await page.getByRole('link', { name: 'Mahesh Thampu M @' }).click({ button: 'right' });

    //Mouse hover
    await page.getByRole('link', { name: 'YouTube Home' }).hover();
    await page.getByRole('link', { name: 'YouTube Home' }).dblclick();
})