const { test, expect } = require('@playwright/test');

test('MouseOver', async ({ page }) => {

    await page.goto('https://demo.opencart.com/');

    const laptops = page.locator("//a[@class='nav-link dropdown-toggle' and text()='Laptops & Notebooks']");
    const macbook = page.locator("//a[text()='MacBook']");

    await laptops.hover();    // Hover on Laptops & Notebooks
    await macbook.hover();    // Hover on MacBook item

    // Optional: Click MacBook
    // await macbook.click();

    await page.waitForTimeout(3000);
});

