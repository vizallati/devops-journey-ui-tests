import { expect, type Page } from '@playwright/test';


export class ProjectsPage {
    readonly page: Page;
    readonly name: string;


    constructor(page: Page) {
        this.page = page;
        this.name = 'Projects';
    }

    async goto() {
        await this.page.getByRole('link', { name: this.name }).click();
    }

    async checkTitle() {
        await expect(this.page).toHaveTitle('My Projects')
    }

}