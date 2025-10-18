import { expect, type Page } from '@playwright/test';


export class HomePage {
    readonly page: Page;
    readonly url: string;
    readonly name: string;


    constructor(page: Page, url: string) {
        this.page = page;
        this.url = url;
        this.name = 'Home';
    }

    async goto() {
        await this.page.goto(this.url);
    }

    async checkTitle() {
        await expect(this.page).toHaveTitle(this.name)
    }

}
