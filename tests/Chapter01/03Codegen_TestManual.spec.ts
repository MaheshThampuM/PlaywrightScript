import { test, expect } from '@playwright/test';

test('Codegen Manual', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('Mahesh Thampu M');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Mahesh Thampu M @' })).toBeVisible();
  await page.getByRole('link', { name: 'Mahesh Thampu M @' }).click();
  await expect(page.locator('#page-header span').filter({ hasText: 'Mahesh Thampu M' })).toBeVisible();
});