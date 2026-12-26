// Walks through the site in the installed Chrome or Edge and saves screenshots.
// All visits run at the same time, each in its own context.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

const only = process.argv[2];
await mkdir('screenshots', { recursive: true });

const serve = async (mode, port) => {
  const server = await createServer({
    mode,
    logLevel: 'error',
    server: { port },
    cacheDir: `node_modules/.vite-${mode}`,
  });
  await server.listen();
  return { server, url: server.resolvedUrls.local[0] };
};
const launch = () =>
  chromium
    .launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
    .catch(() => chromium.launch({ channel: 'msedge', args: ['--enable-unsafe-swiftshader'] }));

const pick = async (page, name) => {
  await page.click('#open-search');
  await page.fill('#query', name);
  await page.keyboard.press('Enter');
  await page.waitForSelector('#panel:not([hidden])');
};
const known = async (page) => {
  await page.click('#open-search');
  const names = await page.locator('.result .who').allTextContents();
  await page.keyboard.press('Escape');
  return names;
};
const finish = async (page, book) => {
  await page.click(`.book:nth-child(${book})`);
  if (await page.locator('#confirm[open]').count()) await page.click('#confirm [value=yes]');
};
const noSideScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

const visits = {
  desktop: {
    context: { viewport: { width: 1440, height: 900 } },
    async run(page, shot) {
      await page.waitForTimeout(1200);
      await shot('welcome');
      await page.click('.choice >> nth=0');
      await page.waitForTimeout(6500);
      await shot('book-1');
      const first = await known(page);
      assert(first.includes('Vin') && !first.includes('TenSoon'), 'book 1 hides later characters');

      await page.click('.book:nth-child(2)');
      await page.click('#confirm [value=no]');
      assert.equal((await known(page)).length, first.length, 'a refused book stays hidden');
      await finish(page, 2);
      const second = await known(page);
      assert(
        second.includes('The thing in the Well') && !second.includes('Ruin'),
        'the alias covers the name',
      );
      await page.waitForTimeout(6500);
      await shot('book-2');
      await pick(page, 'the thing');
      assert.equal(await page.locator('#panel a').count(), 0, 'no wiki link gives the name away');

      await finish(page, 3);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(6500);
      await shot('book-3');
      assert.equal((await known(page)).length, 43);
    },
  },
  returning: {
    context: { viewport: { width: 1440, height: 900 } },
    reading: { 'mistborn-era-1': 3 },
    async run(page, shot) {
      await page.waitForSelector('.book.done:nth-child(3)');
      assert(await page.locator('#home').isHidden(), 'a returning reader is not asked again');
      await pick(page, 'vin');
      await page.waitForTimeout(2600);
      await shot('vin');
      assert.equal(await page.locator('#panel h2').textContent(), 'Vin');
      await page.click('#panel .primary');
      await page.fill('#query', 'durn');
      await page.keyboard.press('Enter');
      assert((await page.locator('.path li').count()) >= 2, 'the path has steps');
      await page.waitForTimeout(4500);
      await shot('path');
      await page.keyboard.press('Escape');
      await page.click('#go-home');
      await page.waitForSelector('#home h1');
      await page.waitForTimeout(2000);
      await shot('home');
      assert.equal(await page.locator('.choice[aria-pressed=true]').textContent(), 'All of them');
      await page.click('.enter');
      await page.waitForSelector('#home', { state: 'hidden' });
      await page.goBack();
      await page.waitForSelector('#home h1');
      await page.goForward();
      await page.waitForSelector('#home', { state: 'hidden' });
      await page.click('.kind-toggle >> nth=4');
      await page.waitForTimeout(2000);
      await shot('without-conflict');
    },
  },
  phone: {
    context: { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    async run(page, shot) {
      await page.waitForTimeout(800);
      await shot('welcome');
      assert(await noSideScroll(page));
      await page.tap('.choice >> nth=2');
      await page.waitForTimeout(6500);
      await shot('sky');
      await page.tap('#open-legend');
      await page.waitForTimeout(300);
      await shot('legend');
      await page.tap('#open-legend');
      await pick(page, 'sazed');
      await page.waitForTimeout(2600);
      await shot('sazed');
      assert(await noSideScroll(page));
      const small = await page.evaluate(() =>
        [...document.querySelectorAll('button, a, summary')]
          .filter((b) => b.offsetParent && b.getBoundingClientRect().height < 40)
          .map((b) => b.textContent),
      );
      assert.deepEqual(small, [], 'everything is big enough to touch');
      // Drag the sheet down to close it.
      const head = await page.locator('#panel h2').boundingBox();
      await page.mouse.move(180, head.y + 10);
      await page.mouse.down();
      for (let i = 1; i <= 12; i++) await page.mouse.move(180, head.y + 10 + i * 20);
      await page.mouse.up();
      assert(await page.locator('#panel').isHidden(), 'the sheet closes when dragged down');
      await page.waitForTimeout(1500);
      // Touch a star by its name.
      const name = await page.locator('#names .name.shown', { hasText: /^Vin$/ }).boundingBox();
      await page.touchscreen.tap(name.x + name.width / 2, name.y + 8);
      await page.waitForSelector('#panel:not([hidden])');
      assert.equal(await page.locator('#panel h2').textContent(), 'Vin');
    },
  },
  cosmere: {
    context: { viewport: { width: 1440, height: 900 } },
    reading: { 'mistborn-era-1': 1 },
    async run(page, shot) {
      await page.waitForSelector('.book');
      await page.click('#open-cosmere');
      await page.waitForTimeout(900);
      await shot('leaving');
      await page.waitForSelector('#cosmere h1');
      await page.waitForTimeout(5000);
      await shot('worlds');
      assert.equal(await page.locator('.world').count(), 7);
      await page.click('.world >> text=Roshar');
      await page.waitForTimeout(1300);
      await shot('travelling');
      await page.waitForTimeout(2600);
      await shot('roshar');
      assert.equal(
        await page.locator('#cosmere button.choice').count(),
        0,
        'an uncharted saga cannot be opened',
      );
      await page.click('.previous');
      await page.waitForTimeout(4000);
      await shot('scadrial');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => document.querySelector('#cosmere h1').textContent === 'The Cosmere');
      await page.waitForTimeout(3500);
      // Touch the planet itself, above its name.
      const name = await page.locator('.world', { hasText: 'Scadrial' }).boundingBox();
      await page.mouse.click(name.x + name.width / 2, name.y - 40);
      await page.click('#cosmere button.choice');
      await page.waitForTimeout(1500);
      await shot('landing');
      await page.waitForSelector('#open-cosmere', { state: 'visible' });
      assert.equal(await page.locator('#cosmere').isHidden(), true);
      await page.goBack();
      await page.waitForSelector('#cosmere h1');
      // Going back again while the mist is closing must not leave a broken page.
      await page.goBack();
      await page.goForward();
      await page.waitForSelector('#cosmere h1');
      await page.goBack();
      await page.waitForSelector('#open-cosmere', { state: 'visible' });
    },
  },
  phoneCosmere: {
    context: { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    reading: { 'mistborn-era-1': 1 },
    async run(page, shot) {
      await page.waitForSelector('.book');
      await page.tap('#open-cosmere');
      await page.waitForSelector('#cosmere h1');
      await page.waitForTimeout(5000);
      await shot('worlds');
      assert(await noSideScroll(page));
      const small = await page.evaluate(() =>
        [...document.querySelectorAll('#cosmere button')]
          .filter((b) => b.getBoundingClientRect().height < 40)
          .map((b) => b.textContent),
      );
      assert.deepEqual(small, [], 'everything is big enough to touch');
      await page.tap('.world >> text=Threnody');
      await page.waitForTimeout(4000);
      await shot('threnody');
      await page.tap('.next');
      await page.waitForTimeout(4000);
      await shot('first-of-the-sun');
    },
  },
  still: {
    context: { viewport: { width: 1024, height: 700 }, reducedMotion: 'reduce' },
    async run(page, shot) {
      await page.click('.choice >> nth=0');
      await page.waitForTimeout(1200);
      await shot('book-1');
      assert((await page.locator('#names .name.shown').count()) > 8, 'names are there at once');
      await page.click('#open-cosmere');
      await page.click('.world >> text=Scadrial');
      await page.waitForTimeout(300);
      await shot('scadrial');
    },
  },
  noWebgl: {
    context: { viewport: { width: 1024, height: 700 } },
    reading: { 'mistborn-era-1': 1 },
    async run(page, shot) {
      await page.waitForSelector('.no-sky');
      await page.click('#open-cosmere');
      await page.click('.world >> text=Scadrial');
      await shot('worlds');
      await page.click('#cosmere button.choice');
      await pick(page, 'vin');
      assert.equal(await page.locator('#panel h2').textContent(), 'Vin');
    },
  },
  crossings: {
    mode: 'crossings',
    context: { viewport: { width: 1280, height: 800 } },
    async run(page, shot) {
      await page.click('.choice >> nth=0');
      await page.waitForSelector('.book');
      await pick(page, 'wanderer');
      assert.equal(
        await page.locator('#panel h3', { hasText: 'Elsewhere' }).count(),
        0,
        'the crossing is hidden',
      );
      await page.click('#open-cosmere');
      await page.click('.world >> nth=1');
      await page.click('#cosmere button.choice');
      await page.click('.choice >> nth=1');
      await page.waitForSelector('#home', { state: 'hidden' });
      await pick(page, 'stranger');
      assert.equal(await page.locator('#panel h3', { hasText: 'Elsewhere' }).count(), 1, 'now it is known');
      await page.waitForTimeout(2500);
      await shot('second-saga');
      await page.click('#open-cosmere');
      await page.waitForSelector('#cosmere h1');
      await page.waitForTimeout(5000);
      await shot('joined-worlds');
      assert.match(await page.locator('#cosmere .lead').textContent(), /dashed line/);
      await page.keyboard.press('Escape');
      await page.waitForSelector('#open-cosmere', { state: 'visible' });
      await pick(page, 'stranger');
      await page.click('#panel .bond >> nth=0');
      await page.waitForTimeout(3000);
      await shot('voyage');
      await page.waitForFunction(() => document.querySelector('#panel h2')?.textContent === 'The Wanderer');
      assert.equal(await page.locator('#saga-title').textContent(), 'First saga');
    },
  },
};

const chosen = Object.entries(visits).filter(([name]) => !only || name === only);
const [main, crossings] = await Promise.all([serve('development', 5311), serve('crossings', 5312)]);
const browser = await launch();
const outcomes = await Promise.all(
  chosen.map(async ([name, { mode, context, reading, run }]) => {
    const page = await (await browser.newContext(context)).newPage();
    if (reading) {
      await page.addInitScript(
        (saved) => localStorage.setItem('constellore-reading', saved),
        JSON.stringify(reading),
      );
    }
    if (name === 'noWebgl') {
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      });
    }
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
    page.setDefaultTimeout(15000);
    try {
      await page.goto(mode === 'crossings' ? crossings.url : main.url);
      await run(page, (shot) => page.screenshot({ path: `screenshots/${name}-${shot}.png` }));
      const real = errors.filter(
        (e) => !/GPU stall|swiftshader|GL Driver Message|Error creating WebGL context/i.test(e),
      );
      assert.deepEqual(real, [], 'the console is clean');
      return [name, 'ok'];
    } catch (error) {
      await page.screenshot({ path: `screenshots/${name}-failed.png` }).catch(() => {});
      return [name, `FAILED: ${error.message}\n${errors.join('\n')}`];
    }
  }),
);
await Promise.all([browser.close(), main.server.close(), crossings.server.close()]);
for (const [name, outcome] of outcomes) console.log(`${name}: ${outcome}`);
process.exit(outcomes.every(([, o]) => o === 'ok') ? 0 : 1);
