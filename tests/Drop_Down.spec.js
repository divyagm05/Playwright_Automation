const {test , expect}=require('@playwright/test')
test("handle drop_down",async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com');
await page.locator("#country").selectOption('india');
await page.waitForTimeout(5000);
//check number of option drop down
const options=await page.$$('#country option');
console.log("Number of options:",options.length);

//check presence of value in the dropdown
const content =await page,locator('#country').textContent();
await expect (content.includes('india')).toBeTruthy();


})


