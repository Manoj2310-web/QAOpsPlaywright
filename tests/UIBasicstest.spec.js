const {test} = require('@playwright/test');

test('First PlayWright Test', async ({browser,page})=>
    {
// const context = await browser.newContext();
// const page = await context.newPage();
await page.goto("hhtps://rahulshettyacademy.com/loginpagePractise/");
})