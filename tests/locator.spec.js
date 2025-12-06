const { test, expect } = require('@playwright/test');

test('Locators', async ({ page }) => {

  await page.goto('https://demoblaze.com');

  // Login button
  await page.locator('#login2').click();

  // Username
  await page.locator('#loginusername').fill("Nirmala.B");

  // Password
  await page.locator('#loginpassword').fill('05-04-1999');

  // Login button (inside popup)
  await page.locator('.btn.btn-primary').nth(2).click();
});

   






