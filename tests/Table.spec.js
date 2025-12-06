
const {test, expect} =require('playwright/test')

test("handle table",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const table= page.locator('#productTable')
    const columns =await table.locator('thead tr th')
console.log('Number of columns:',await columns.count())
        expect (await columns.count()).toBe(4)

    const rows= await table.locator('tbody tr')
    console.log('Number of columns:', rows.count())
    expect (await rows.count()).toBe(5)

    const matchedRow=rows.filter({
        has:page.locator('td'),
        hasText:'Product 4'
    })
    matchedRow.locator('input').check()

    await page.waitForTimeout(5000)

    //we can select mulyiple products
    await selectProduct(rows,page,'Product 1')
    await selectProduct(rows,page,'Product 3')
    await selectProduct(rows,page,'Product 5')
})

