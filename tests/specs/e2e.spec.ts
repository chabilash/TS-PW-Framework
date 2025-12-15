import {expect, test} from '@playwright/test'
import LoginPom from '../pom/loginPom'
import HomePOM from '../pom/homePom'
import ProductPOM from '../pom/productPom'
import CartPOM from '../pom/cartPom'
import CheckoutPOM from '../pom/checkoutPom'

test.skip('Login Test', async ({page}) => {

    let loginPOM = new LoginPom(page)
    let homePOM = new HomePOM(page)

    await loginPOM.goto()
    // await loginPOM.fillUserName('abilashchintalacheruvula@gmail.com')
    // await loginPOM.fillPassword("Note@8008")
    // await loginPOM.clickSubmitBTN()
    // await homePOM.clickProductLink()

    // Method & Page Chaining:
    // ----------------------
    // await (
    //     await (
    //         await (
    //             await loginPOM.fillUserName("abilashchintalacheruvula@gmail.com")
    //         ).fillPassword("Note@8008")
    //     ).clickSubmitBTN()
    // ).clickProductLink()

    // Single Line of all above actions:
    // ---------------------------------
    // await (await (await (await loginPOM.fillUserName('abilashchintalacheruvula@gmail.com')).fillPassword("Note@8008")).clickSubmitBTN()).clickProductLink()


    // For Single method created in loginPom.ts file:
    // -----------------------------------------------
    // await (await loginPOM.enterCredentials('abilashchintalacheruvula@gmail.com','Note@8008')).clickProductLink()

    // Another way of writing for the single method:
    // ---------------------------------------------
    homePOM = await loginPOM.enterCredentials('abilashchintalacheruvula@gmail.com','Note@8008')
    await homePOM.clickProductLink()

})

test.only('E2E Flow', async ({page}) => {

    let loginPOM = new LoginPom(page)
    let homePOM = new HomePOM(page)

    await loginPOM.goto()
    
    homePOM = await loginPOM.enterCredentials('abilashchintalacheruvula@gmail.com','Note@8008')
    let productPOM : ProductPOM =  await homePOM.clickProductLink()
    let cartPOM : CartPOM = await productPOM.fillProductDetails("L" , "Green" , "3")
    let products: string[][] = await cartPOM.getProducts()
    products.forEach((product) => {
      console.log("Product data is : ", product)
    })
    let checkoutPOM : CheckoutPOM = await cartPOM.clickCheckoutButton()
    await (await (await (await (await checkoutPOM.fillAddressDetails("Abilash Ch", "123456789", "321 New Port Richey", "Tampa", "34567", "United States", "Florida")).selectShippingMethod("standard")).clickContinueToPayment()).selectDeliveryMethod("cash")).clickPlaceOrderButton();

    // await page.pause();

})






/*
test.skip('E2E Flow created by CodeGen!', async ({ page }) => {
  await page.goto('https://demo.evershop.io/account/login');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('abilashchintalacheruvula@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Note@8008');
  await page.getByRole('button', { name: 'SIGN IN' }).click();
  await page.locator('a').filter({ hasText: 'Nike react infinity run' }).click();
  await page.getByRole('link', { name: 'L', exact: true }).click();
  await page.getByRole('link', { name: 'Green' }).click();
  await page.getByRole('textbox', { name: 'Qty' }).click();
  await page.getByRole('textbox', { name: 'Qty' }).fill('5');
  await page.getByRole('button', { name: 'ADD TO CART' }).click();
  await page.getByRole('link', { name: 'VIEW CART (1)' }).click();
  await page.getByRole('button').first().click();
  await page.getByRole('link', { name: 'CHECKOUT' }).click();
  await page.getByRole('textbox', { name: 'Full name' }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Abilash');
  await page.getByRole('textbox', { name: 'Telephone' }).click();
  await page.getByRole('textbox', { name: 'Telephone' }).fill('1234567');
  await page.getByRole('textbox', { name: 'Address' }).click();
  await page.getByRole('textbox', { name: 'Address' }).fill('33321 Dion Nash Drive');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('Tampa');
  await page.getByLabel('Country').selectOption('US');
  await page.getByLabel('Province').selectOption('US-CA');
  await page.getByRole('textbox', { name: 'Postcode' }).click();
  await page.getByRole('textbox', { name: 'Postcode' }).fill('34567');
  await page.locator('.radio-unchecked').first().click();
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(3).click();
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.getByRole('main')).toContainText('Thank you Abilash Chintalacheruvula!');
  await page.getByText('Order #').click();
  await page.getByRole('link', { name: 'CONTINUE SHOPPING' }).click();
  await expect(page.locator('h1')).toContainText('Your Heading Here');
})
*/
