import { setWorldConstructor, World, IWorldOptions, Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, firefox, webkit, Page } from '@playwright/test';
import { config } from './config';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  headless = config.headless;

  constructor(options: IWorldOptions) {
    super(options);
    if (options.parameters && typeof options.parameters.headless === 'boolean') {
      this.headless = options.parameters.headless;
    }
  }
}

setWorldConstructor(CustomWorld);
setDefaultTimeout(20_000);

Before(async function (this: CustomWorld) {
  const browserType = config.browser.toLowerCase();
  const launcher = browserType === 'firefox' ? firefox : browserType === 'webkit' ? webkit : chromium;

  this.browser = await launcher.launch({ headless: this.headless });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }

  await this.context?.close();
  await this.browser?.close();
});
