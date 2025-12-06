const {test , expect}=require('@playwright/test')
test("handle hidden drop_down",async ({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList')

    await page.locator("[name='username']").fill('Admin');
     await page.locator("[name='password']").fill('admin123');
     await page.locator("[type='submit']").click();

     await page.locator("//a[@class='oxd-main-menu-item active toggle']").click();

    await page.waitForTimeout(5000);
})
