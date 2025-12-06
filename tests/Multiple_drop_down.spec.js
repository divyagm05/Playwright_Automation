const {test, expect}=require('@playwright/test')
test("Multiple handle", async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.selectOption('#colors',['Blue','Red','Yellow'])


    //check number options in drop dowwn
    const options=await page.locator('#colors option')
    await expect(options).toHaveCount(7);

    

    //check number options in drop down using JS array
    //const options=await page.$$('#colors option');
    //console.log("Number of options:",options.length);

    //check value of presence 
    const content=await page.locator('#colors option').textContent()
    await expect(content.includes('Black')).toBeFalsy();

    await page.waitForTimeout(5000);

})