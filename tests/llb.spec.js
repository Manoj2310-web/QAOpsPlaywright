import {test, expect} from '@playwright/test';

test.only('Playwright Special Locators', async({page})=>
    {
        await page.goto("https://rahulshettyacademy.com/angularpractice/");
        await page.getByLabel("Check me out if you Love IceCreams!").click();
        await page.getByLabel("Employed").check();
        await page.getByLabel("Gender").selectOption("Female");
        await page.getByPlaceholder("Password").fill("123");
        await page.getByRole("button",{name: 'Submit'}).click();
        


});