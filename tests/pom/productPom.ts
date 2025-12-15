import { expect, Locator, Page } from "@playwright/test";
import CartPOM from "./cartPom";

export default class ProductPOM {

    private page : Page
    private sizeType : string
    private colorType : string
    private quantityTB : Locator
    private addToCartBTN : Locator
    private viewCartBTN : Locator

    constructor(page : Page) {
        this.page = page
        this.sizeType        = "(//ul[contains(@class,'variant-option-list')])[1]//li/a[text()='$$']"
        this.colorType       = "(//ul[contains(@class,'variant-option-list')])[2]//li/a[text()='$$']"
        this.quantityTB      = this.page.locator('[name="qty"]')
        this.addToCartBTN    = this.page.getByText('ADD TO CART', { exact: true })
        this.viewCartBTN     = this.page.locator("//a[@class='add-cart-popup-button']")
    }

    // Methods:

    private createSizeLocator(size : string) : Locator {
        let sizeTypeLocator : Locator = this.page.locator(this.sizeType.replace("$$",size))
        return sizeTypeLocator
    }

    public async selectSize(size: string) : Promise<ProductPOM>{
        await this.page.waitForLoadState("load")
        let sizeLocator : Locator = this.createSizeLocator(size)
        await sizeLocator.click()
        await sizeLocator.locator("//parent::li[@class='selected']").waitFor({state : 'visible'})
        return this
    }

    private createColorLocator(color : string) : Locator {
        let colorTypeLocator : Locator = this.page.locator(this.colorType.replace("$$",color))
        return colorTypeLocator
    }

    public async selectColor(color: string) : Promise<ProductPOM>{
        await this.page.waitForLoadState("load")
        let colorLocator : Locator = this.createColorLocator(color)
        await colorLocator.click()
        await colorLocator.locator("//parent::li[@class='selected']").waitFor({state : 'visible'})
        return this
    }

    public async fillQuantity(qty: string) : Promise<ProductPOM>{
        await this.quantityTB.fill(qty)
        return this
    }

    public async clickAddToCart() : Promise<ProductPOM>{
        await this.addToCartBTN.click()
        return this
    }

    public async clickviewCartBTN() : Promise<CartPOM>{
        await this.viewCartBTN.click()
        return new CartPOM(this.page)
    }

    // Single method to manage above all actions:
    public async fillProductDetails(size: string , color: string , qty: string) : Promise<CartPOM>{
        await this.selectSize(size)
        await this.selectColor(color)
        await this.fillQuantity(qty)
        await this.clickAddToCart()
        return await this.clickviewCartBTN()

    }




}

