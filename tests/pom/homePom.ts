import { expect, Locator, Page } from "@playwright/test";


export default class HomePOM {

    private headingText : Locator
    private page : Page

    constructor(page : Page) {
        this.page = page
        this.headingText = page.locator("//h1[text()='Your Heading Here']")
    }

    public async assertHeadingText(headingtext : string){
        await expect(this.headingText).toHaveText(headingtext);
        console.log("Heading Text Assertion Successful!!!")
    }



}