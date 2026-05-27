import { Page, expect } from '@playwright/test';
import { config } from '../support/config';

export class SearchPage {
  constructor(private readonly page: Page) {}

  async gotoHome(): Promise<void> {
    await this.page.goto(config.baseUrl);
  }

  async search(query: string): Promise<void> {
    const searchBox = this.page.locator("textarea[name='q'], input[name='q']").first();
    await searchBox.waitFor({ state: 'visible' });
    await searchBox.fill(query);
    await searchBox.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async assertResultsContain(text: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
    await expect(this.page.locator('body')).toContainText(text);
  }
}
