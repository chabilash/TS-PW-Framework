import {test} from '@playwright/test'
import LoginPom from '../pom/loginPom'
import HomePOM from '../pom/homePom'

test.only('Login Test', async ({page}) => {

    let loginPOM = new LoginPom(page)
    let homePOM = new HomePOM(page)

    await loginPOM.goto()
    // await loginPOM.fillUserName('abilashchintalacheruvula@gmail.com')
    // await loginPOM.fillPassword("Note@8008")
    // await loginPOM.clickSubmitBTN()
    // await homePOM.assertHeadingText('Your Heading Here')

    // Method & Page Chaining:
    // ----------------------
    // await (
    //     await (
    //         await (
    //             await loginPOM.fillUserName("abilashchintalacheruvula@gmail.com")
    //         ).fillPassword("Note@8008")
    //     ).clickSubmitBTN()
    // ).assertHeadingText('Your Heading Here')

    await (await (await (await loginPOM.fillUserName('abilashchintalacheruvula@gmail.com')).fillPassword("Note@8008")).clickSubmitBTN()).assertHeadingText('Your Heading Here')

})