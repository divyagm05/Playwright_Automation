const{test, expect}= require('@playwright/test')
test('AsserationTest',async({page})=>{
    await page.goto('https://demo.nopcommerce.com');
    //1
    await expect(page).toHaveURL('https://demo.nopcommerce.com');
 //await expect(page).toHaveTitle('nopCommerce demo store. Register');
 const logoElement =await page.locator('.header-logo');
 await expect(logoElement).toBeVisible();
 //
 const searchStoreBox =await page.locator('#small-searchterms');
 await expect(searchStoreBox).toBeEnabled();


 //const NewsletterCheckbox = await page.locator('#Newsletter');
 //await expect(NewsletterCheckbox).toBeChecked()

 //
 const regButton= await page.locator('#register-regButton')
 await expect(regButton).toHaveAttribute('type','submit')

})