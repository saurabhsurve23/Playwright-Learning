import { test, chromium } from 'playwright/test';

test('basic test', async () => {
  const browser = await chromium.launch({ headless: false });

  const page = await browser.newPage();

    await page.goto("https://www.amazon.in/");

    let title = await page.title();
    console.log(title);

    page.pause();
});

