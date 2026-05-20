import { test, expect } from '@playwright/test';

test('Tag1', async ({ page }) => {

})

test('Tag1',{tag:['@SmokeTesting']}, async ({ page }) => {

})

test('Tag1',{tag:['@SmokeTesting','@Regression']}, async ({ page }) => {

})

test('Tag1',{tag:['@Regression']}, async ({ page }) => {

})
