const {test, expect}=require('@playwright/test')

test('handle inputbox', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com')
    //input box
    page.locator("//input[@id='name']").fill("Nirmala");

  await page.waitForTimeout(5000);
})