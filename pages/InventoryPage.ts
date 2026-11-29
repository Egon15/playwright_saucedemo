import {Page, Locator} from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async addProductToCart(productName: string) {
        const productCard = this.page.locator('[data-test="inventory-item"]').filter({has: this.page.getByText(productName, {exact: true})});
        await productCard.getByRole('button', {name: 'Add to cart'}).click();
    }

    async goToCart() {
        await this.cartLink.click();
    }
}