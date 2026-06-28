const { test, expect } = require('@playwright/test');

test('First Playwright Test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://google.com");
    console.log(page.title());
    await expect(page).toHaveTitle("Google");
});

test('Browser Context Playwright Test', async ({ browser }) => {

    

    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    const cardTitle = page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //css
    await username.fill("Manoj");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await signIn.click();
    //wait until this locator shown up page
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //type - fill
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signIn.click();
    console.log(await cardTitle.first().textContent());
    // console.log(await cardTitle.nth(1).textContent());
    const allTitles = await cardTitle.allTextContents();
    console.log(allTitles);
});

test("This is my trail", async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const username = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const login = page.locator("#login");
    const cardTitle1 = page.locator(".card-body b");
    await username.fill("manojgedia94@gmail.com");
    await password.fill("Manoj@123");
    await login.click();
    console.log(await cardTitle1.first().textContent());
  //  await page.waitForLoadState('networkidle');
    await page.cardTitle1.first().waitFor();
    console.log(await cardTitle1.allTextContents());
    


});

test("New Test", async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username = page.locator("#username");
    const password = page.locator("#password");
    //const dropdown = page.locator(".select.form-control");
    const radio = page.locator(".radiotextsty");
    const documentLink = page.locator("[href*='-request']");
    await username.fill("Manoj");
    await password.fill("Test");
    //await dropdown.selectOption("option[value='consult']");
    await radio.last().click();
    await page.locator("#okayBtn").click();
    //assertion
    await expect (page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
   // await page.locator("#terms").unCheck();
    // expect(await page.locator("#terms").isChecked).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");
    
    


});


test('CHild Window Handling', async({browser}) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='-request']");
    await documentLink.click();
    const page2 = context.waitForEvent('page');
});

test.only('Client App Login', async({page})=>{

    const email = 'manojgedia94@gmail.com';
    const productName = 'ZARA COAT 3';
    const Products = await page.locator(".card-body");
    const username = page.locator("#userEmail");
    const password = page.locator("#userPassword");
    const login = page.locator("#login");
    const cardTitle1 = page.locator(".card-body b");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await username.fill("manojgedia94@gmail.com");
    await password.fill("Manoj@123");
    await login.click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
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

    await page.locator("input.input.txt").first().fill("123");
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