const {test, expect} =require('@playwright/test')
test("Soft assertion",async({page})=>{
    await page.goto('https://demoblaze.com')
    //
    await expect(page).toHaveTitle('STORE');
    await expect(page).toHaveURL('https://demoblaze.com');
    await expect(page.locator('.navbar-brand')).toBeVisible();

})