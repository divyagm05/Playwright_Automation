const {test, expect} = require('@playwright/test')
test('built-inlocators', async ({ page }) => {
  await page.goto('https://hrm.medgre.com/web/index.php/auth/login');

  const logo = page.getByAltText('orangehrm-logo').nth(1);
  await expect(logo).toBeVisible();

  await page.getByPlaceholder('Username').fill('Nirmala');
  await page.getByPlaceholder('Password').fill('05-04-1999');

  await page.getByRole('button', { name: 'Login' }).click();
});
