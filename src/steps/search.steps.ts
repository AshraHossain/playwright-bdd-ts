import { Given, Then, When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { SearchPage } from '../pages/SearchPage';

let searchPage: SearchPage;

Given('I open the Microsoft homepage', async function (this: CustomWorld) {
  searchPage = new SearchPage(this.page);
  await searchPage.gotoHome();
});

When('I search for {string}', async function (this: CustomWorld, query: string) {
  await searchPage.search(query);
});

Then('I should see results related to {string}', async function (this: CustomWorld, expected: string) {
  await searchPage.assertResultsContain(expected);
});
