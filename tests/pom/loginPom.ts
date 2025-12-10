import { Locator, Page } from "@playwright/test";
import HomePOM from "./homePom";


export default class LoginPOM {

    // Instance Variables:
    private page : Page
    private userNameTB: Locator
    private passwordTB: Locator
    private submitBTN : Locator

    // Constructor to create object of this class:
    constructor(page: Page){
        this.page = page
        this.userNameTB = this.page.locator("input[name='email']")
        this.passwordTB = this.page.locator("input[name='password']")
        this.submitBTN  = this.page.locator("button[type='submit']")
    }


    // Re-usable methods:
    public async goto(){
        await this.page.goto("account/login")
    }

    public async fillUserName(userName : string) : Promise<LoginPOM>{
        await this.userNameTB.fill(userName)
        return this
    }

    public async fillPassword(password : string) : Promise<LoginPOM>{
        await this.passwordTB.fill(password)
        return this
    }

    public async clickSubmitBTN() : Promise<HomePOM>{
        await this.submitBTN.click()
        return new HomePOM(this.page)
    }

    //Instead of 3 different methods, we can tighten it to single method as below:
    public async enterCredentials(userName : string, password : string) : Promise<HomePOM>{
        await this.fillUserName(userName)
        await this.fillPassword(password)
        return await this.clickSubmitBTN()
    }


}