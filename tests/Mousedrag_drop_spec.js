const {test, expect} = require('@playwright/test')
test('Drag and drop', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const Drag=await page.locator('//*[@id="draggable"]')
    const Drop=await page.locator('//*[@id="droppable"]')


    await Drag.dragTo(Drop)

    await page.waitForTimeout(5000)

}
)
