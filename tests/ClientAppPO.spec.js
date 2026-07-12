const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../pageobjects/LoginPage')

test('Client App Login', async({page})=>{

    const email = 'manojgedia94@gmail.com';
    const productName = '';
    const Products = await page.locator(".card-body");
    const username = page.getByPlaceholder("email@example.com");
    const password = page.getByPlaceholder("enter your passsword");
    const login = page.getByRole('button',{name:"Login"});
    const cardTitle1 = page.locator(".card-body b");
    const loginpage = new LoginPage(page);
    //await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await loginpage.goTo();
    await loginpage.validLogin(username, password);
    
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button",{hasText:"Add To Car"}).click();
    const title = await cardTitle1.allTextContents();
    console.log(title);
    const count = await Products.count();
    for(let i=0; i< count; ++i)
    {
        if(await Products.nth(i).locator("b").textContent() === productName)
        {
            //add to cart
            await Products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    await expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();

    await page.locator("div input.input.txt").first().fill("123");
    await page.locator(".field input.txt").first().fill("Manoj Gedia");
   // await page.locator(".input txt ng-untouched ng-pristine ng-valid").fill("Rahulshettyacademy");
    await page.locator("[placeholder*=Country]").pressSequentially("ind");

    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i = 0; i < optionsCount; ++i)
    {
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text === " India")
            {
                await dropdown.locator("button").nth(i).click();
                break;
            }
    }
    
    await expect(page.locator(".user__name [type='text'] ").first()).toContainText(email);
    await page.locator(".action__submit ").click();
});