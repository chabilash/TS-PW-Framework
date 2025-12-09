import { Locator, Page } from "@playwright/test";
import HomePOM from "./homePom";


export default class LoginPom {

    // Instance Variables:
    private page : Page
    private userNameTB: Locator
    private passwordTB: Locator
    private submitBTN : Locator

    // Constructor to create object of this class:
    constructor(page: Page){
        this.page = page
        this.userNameTB = page.locator("input[name='email']")
        this.passwordTB = page.locator("input[name='password']")
        this.submitBTN  = page.locator("button[type='submit']")
    }


    // Re-usable methods:
    public async goto(){
        await this.page.goto("account/login")
    }

    public async fillUserName(userName : string) : Promise<LoginPom>{
        await this.userNameTB.fill(userName)
        return this
    }

    public async fillPassword(password : string) : Promise<LoginPom>{
        await this.passwordTB.fill(password)
        return this
    }

    public async clickSubmitBTN() : Promise<HomePOM>{
        await this.submitBTN.click()
        return new HomePOM(this.page)
    }


}