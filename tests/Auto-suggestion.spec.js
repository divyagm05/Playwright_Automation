const { test, expect } = require('@playwright/test');

test('Auto Suggestion Example - Google', async ({ page }) => {
    await page.goto('https://www.google.com');

    
    await page.locator('input[name="q"]').fill('playwright');

    
    await page.waitForSelector('li span');

    
    await page.locator('li span', { hasText: 'playwright testing' }).click();

    await expect(page).toHaveTitle(/playwright testing/i);
});
