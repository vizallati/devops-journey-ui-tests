import { expect, type Page } from '@playwright/test';

export class AboutPage {
    readonly page: Page;
    readonly name: string;


    constructor(page: Page) {
        this.page = page;
        this.name = 'About';
    }

    async goto() {
        await this.page.getByRole('link', { name: this.name }).click();
    }

    async checkTitle() {
        await expect(this.page).toHaveTitle('About Me');
    }

}