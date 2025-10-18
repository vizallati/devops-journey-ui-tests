import { test} from '@playwright/test';
import {HomePage} from "../pages/home-page";
import {PlaygroundPage} from "../pages/playgroud-page";
import {DevopsPage} from "../pages/devops-page";
import {AboutPage} from "../pages/about-page";
import {ArticlesPage} from "../pages/articles-page";
import {TestAutomationPage} from "../pages/test-automation-page";
import {ProjectsPage} from "../pages/projects-page";
import {ActivityFeedPage} from "../pages/activity-feed-page";
import {OtherInterestsPage} from "../pages/other-interests-page";
import {baseUrl} from "../playwright.config";

let homePage: HomePage;
let playgroundPage: PlaygroundPage;
let devopsPage: DevopsPage;
let aboutPage: AboutPage;
let articlesPage: ArticlesPage;
let testAutomationPage: TestAutomationPage;
let projectsPage: ProjectsPage;
let activityFeedPage: ActivityFeedPage;
let otherInterestsPage: OtherInterestsPage;



test.describe('Check page titles', () => {
    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page, baseUrl);
        await homePage.goto()
    });

    test('Home', async () => {
        await homePage.checkTitle();
    });

    test('Activity feed', async ({ page }) => {
        activityFeedPage = new ActivityFeedPage(page)
        await activityFeedPage.goto();
        await activityFeedPage.checkTitle();
    });
    test('Projects', async ({ page }) => {
        projectsPage = new ProjectsPage(page)
        await projectsPage.goto();
        await projectsPage.checkTitle();
    });
    test('Test Automation Journey', async ({ page }) => {
        testAutomationPage = new TestAutomationPage(page)
        await testAutomationPage.goto();
        await testAutomationPage.checkTitle();
    });
    test('Devops Journey', async ({ page }) => {
        devopsPage = new DevopsPage(page)
        await devopsPage.goto();
        await devopsPage.checkTitle();
    });
    test('About', async ({ page }) => {
        aboutPage = new AboutPage(page)
        await aboutPage.goto();
        await aboutPage.checkTitle();
    });
    test('Articles', async ({ page }) => {
        articlesPage = new ArticlesPage(page)
        await articlesPage.goto();
        await articlesPage.checkTitle();
    });
    test('Other Interests', async ({ page }) => {
        otherInterestsPage = new OtherInterestsPage(page)
        await otherInterestsPage.goto();
        await otherInterestsPage.checkTitle();
    });
    test('Playground', async ({ page }) => {
        playgroundPage = new PlaygroundPage(page)
        await playgroundPage.goto();
        await playgroundPage.checkTitle();
    });
});