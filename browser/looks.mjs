import { chromium } from 'playwright-core';
import { createServer } from 'vite';

const server = await createServer({
  logLevel: 'error',
  server: { port: 5331 },
  cacheDir: 'node_modules/.vite-looks',
});
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
const jobs = [];
for (const look of ['spires', 'steel', 'chart'])
  for (const phone of [false, true]) jobs.push({ look, phone });
await Promise.all(
  jobs.map(async ({ look, phone }) => {
    const page = await (
      await browser.newContext(
        phone
          ? { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
          : { viewport: { width: 1440, height: 900 } },
      )
    ).newPage();
    page.on('pageerror', (e) => console.log(look, e.message));
    page.on('console', (m) => m.type() === 'error' && console.log(look, m.text().slice(0, 300)));
    const name = `screenshots/look-${look}${phone ? '-phone' : ''}`;
    await page.goto(`${url}?look=${look}`);
    await page.waitForSelector('.choice');
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${name}-home.png` });
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
      console.log(name, 'scrolls sideways');
    await page.click('.choice >> nth=0');
    await page.waitForTimeout(6000);
    await page.screenshot({ path: `${name}-sky.png` });
    if (phone) return;
    await page.click('#open-search');
    await page.fill('#query', 'vin');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${name}-vin.png` });
  }),
);
await browser.close();
await server.close();
process.exit(0);
