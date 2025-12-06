const{test, expected, expect } =require("@playwright/test");
test('Mouse Double Click',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const btncopy =await page.locator('//*[@id="HTML10"]/div[1]/button')

    await btncopy.dblclick()
    const f2 =await page.locator("//input [@id='field2']")
    await expect(f2).toHaveValue('Hello World!')

    await page.waitForTimeout(3000)


})

