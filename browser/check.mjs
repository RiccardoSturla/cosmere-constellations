// Walks through the site in the installed Chrome or Edge and saves screenshots.
// Several visits run at the same time, each in its own context. More of them would slow each other down.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

// Names choose some visits. "1/2" and "2/2" are halves of all of them, to be run side by side.
const [part, parts] = process.argv[2]
  ?.match(/^(\d+)\/(\d+)$/)
  ?.slice(1)
  .map(Number) ?? [1, 1];
const only = process.argv.slice(2).filter((name) => !name.includes('/'));
await mkdir('screenshots', { recursive: true });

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
  const names = await page.locator('#results .who').allTextContents();
  await page.keyboard.press('Escape');
  return names;
};
const finish = async (page, book) => {
  await page.click(`.book:nth-child(${book})`);
  if (await page.locator('#confirm[open]').count()) await page.click('#confirm [value=yes]');
};
/** Answers the home page: which book, and whether it is finished or still open. */
const begin = async (page, book, answer = 'yes') => {
  await page.click(`#home .choice:nth-child(${book})`);
  await page.click(`#confirm [value=${answer}]`);
};
const open = async (page, saga) => {
  await page.click('.all');
  await page.click(`#saga-list >> text="${saga}"`);
  await page.waitForFunction((title) => document.querySelector('.saga-name')?.textContent === title, saga);
};
/** Moves one or two fingers from place to place, with the timing of a real hand even on a busy computer. */
/** A first visit starts from the chart of the worlds: this goes on to the page of the saga in front. */
const pastChart = async (page) => {
  await page.waitForSelector('#cosmere.chart .go');
  await page.click('#to-sagas');
  await page.waitForSelector('#home:not([hidden])');
};
/** Names of worlds that cover one another. */
const touching = (page) =>
  page.evaluate(() => {
    const names = [...document.querySelectorAll('.world .who')].map((e) => [
      e.textContent,
      e.getBoundingClientRect(),
    ]);
    return names.flatMap(([a, p], i) =>
      names
        .slice(i + 1)
        .filter(([, q]) => p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom)
        .map(([b]) => `${a} and ${b}`),
    );
  });

const swipe = async (page, from, to, steps = 8) => {
  const touch = await page.context().newCDPSession(page);
  const at = (t) =>
    from.map(([x, y], i) => ({ x: x + (to[i][0] - x) * t, y: y + (to[i][1] - y) * t, id: i }));
  let timestamp = Date.now() / 1000;
  const send = (type, touchPoints) => {
    timestamp += 0.016;
    return touch.send('Input.dispatchTouchEvent', { type, touchPoints, timestamp });
  };
  await send('touchStart', at(0));
  for (let i = 1; i <= steps; i++) await send('touchMove', at(i / steps));
  await send('touchEnd', []);
};
/** Pixels between two names in the sky. */
const gap = (page, one, other) =>
  page.evaluate(
    (names) => {
      const [a, b] = names.map((name) =>
        [...document.querySelectorAll('#names .name')]
          .find((n) => n.textContent === name)
          .getBoundingClientRect(),
      );
      return Math.hypot(a.x + a.width / 2 - b.x - b.width / 2, a.y - b.y);
    },
    [one, other],
  );
const noSideScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

const visits = {
  firstVisit: {
    chart: true,
    context: { viewport: { width: 1440, height: 900 } },
    async run(page, shot) {
      const words = () => page.locator('#cosmere .page').textContent();
      const opening = await words();
      assert.equal(
        await page
          .locator('#places button')
          .first()
          .textContent()
          .then((t) => t.trim()),
        'Worlds',
      );
      await page.click('.start .go');
      assert.equal(await page.locator('#saga-list .pick').count(), 16, 'every saga is one touch away');
      await page.click('#saga-list .pick >> text="The Stormlight Archive"');
      await page.waitForFunction(() => document.querySelectorAll('#home .choice').length === 5);
      await page.click('#to-worlds');
      await page.waitForSelector('#cosmere.chart .go');
      assert.equal(await words(), opening, 'Worlds is the page the site opened on');
      await page.goBack();
      await page.waitForSelector('#home:not([hidden])');
      await page.goBack();
      await page.waitForSelector('#cosmere.chart .go');
      await page.waitForTimeout(6000);
      await shot('chart');
      assert.deepEqual(await touching(page), [], 'every name has room');
      const corner = await page.locator('#cosmere .page').boundingBox();
      for (const name of await page.locator('.world .who').all()) {
        const box = await name.boundingBox();
        assert(
          box.y + box.height <= corner.y || box.x >= corner.x + corner.width,
          'the title covers no world',
        );
      }
      // The mouse on a figure brings out its world, and tells its books.
      const lit = () => page.locator('.pointed .who').allTextContents();
      const breath = await page.locator('.world >> text=Nalthis').boundingBox();
      await page.mouse.move(breath.x + 230, breath.y - 40, { steps: 4 });
      await page.waitForTimeout(500);
      assert.deepEqual(await lit(), ['Nalthis']);
      assert.equal(await page.locator('.pointed .sagas').textContent(), 'Warbreaker');
      await shot('nalthis');
      for (const name of await page.locator('.world').all()) {
        await name.hover();
        await page.waitForTimeout(450);
        assert.equal((await lit()).length, 1, 'one world at a time');
        const box = await page.locator('.pointed .sagas').boundingBox();
        assert(
          box.x >= 0 && box.x + box.width <= 1440 && box.y + box.height <= 900,
          `its books fit: ${await lit()} ${JSON.stringify(box)}`,
        );
      }
      await page.mouse.move(620, 480);
      assert.deepEqual(await lit(), []);
      await page.mouse.click(620, 480);
      await page.keyboard.press('Escape');
      assert(await page.locator('.start').isVisible(), 'the empty sky and Escape do not leave the page');
      await page.click('.world >> text=Lumar');
      await page.waitForSelector('#cosmere.close-up');
      await page.goBack();
      await page.waitForSelector('#cosmere.chart .go');
      await page.reload();
      await page.waitForSelector('#cosmere.chart .go');
      await pastChart(page);
      await page.click('#go-home');
      await pastChart(page);
      await begin(page, 1);
      await page.waitForSelector('#home', { state: 'hidden' });
      await page.reload();
      await page.waitForSelector('.book.done');
      assert(await page.locator('#cosmere').isHidden(), 'who comes back finds their sky');
    },
  },
  phoneFirstVisit: {
    chart: true,
    context: { viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true },
    async run(page, shot) {
      await page.waitForSelector('.start .go');
      await page.waitForTimeout(6000);
      await shot('chart');
      assert.deepEqual(await touching(page), [], 'every name has room');
      assert(await noSideScroll(page), 'nothing sticks out');
      await page.setViewportSize({ width: 740, height: 360 });
      await page.waitForTimeout(2000);
      await shot('sideways');
      assert.deepEqual(await touching(page), [], 'every name has room on its side');
      await page.tap('.start .go');
      await page.tap('#saga-list .pick >> text="Elantris"');
      await page.waitForSelector('#home .go');
      for (const [width, height] of [
        [360, 640],
        [740, 360],
      ]) {
        await page.setViewportSize({ width, height });
        await page.tap('.turn .all');
        await page.tap('#saga-list .pick >> text="The Stormlight Archive"');
        await page.waitForFunction(() => document.querySelectorAll('#home .choice').length === 5);
        await page.waitForTimeout(900);
        const tops = [];
        for (const part of ['.brand', '.saga-name']) tops.push(await page.locator(part).boundingBox());
        assert(tops[0].y + tops[0].height <= tops[1].y + 2, `the two names do not touch at ${width}`);
        await page.tap('.turn .step >> nth=0');
      }
    },
  },
  desktop: {
    context: { viewport: { width: 1440, height: 900 } },
    async run(page, shot) {
      await page.waitForTimeout(1200);
      await shot('welcome');
      await begin(page, 1);
      await page.waitForTimeout(6500);
      await shot('book-1');
      assert(!/MeLaan|Zane|TenSoon/.test(await page.content()), 'names to come are nowhere in the page');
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
      assert.equal((await known(page)).length, 45);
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
      await page.click('#panel .trace');
      await page.fill('#query', 'durn');
      await page.keyboard.press('Enter');
      assert((await page.locator('.path li').count()) >= 2, 'the path has steps');
      await page.waitForTimeout(4500);
      await shot('path');
      await page.goBack();
      await page.waitForFunction(() => document.querySelector('#panel h2')?.textContent === 'Vin');
      await page.click('#panel .more');
      assert.equal(
        await page.locator('#panel .chapters li').count(),
        2,
        'the earlier books are told on request',
      );
      await shot('whole-story');
      await page.click('#panel .chip >> nth=1');
      const shown = await page.locator('#panel .bond:visible .kind').allTextContents();
      assert.equal(new Set(shown).size, 1, 'a chip leaves one kind of bond');
      await page.keyboard.press('Escape');
      await page.click('#to-sagas');
      await page.waitForSelector('#home h1');
      await page.waitForTimeout(2000);
      await shot('home');
      assert.equal(await page.locator('.choice[aria-pressed=true]').textContent(), 'The Hero of Ages');
      await page.click('.go');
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
      await begin(page, 3);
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
        [...document.querySelectorAll('button, a')]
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
  gestures: {
    context: { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    async run(page, shot) {
      const title = () => page.locator('.saga-name').textContent();
      const first = await title();
      await page.tap('#to-sky');
      assert(await page.locator('#home').isVisible(), 'the sky waits for an answer');
      await swipe(page, [[300, 380]], [[80, 390]]);
      assert.notEqual(await title(), first, 'a swipe turns to the next saga');
      assert.equal(await page.locator('.count').textContent(), '2 of 16');
      await page.waitForTimeout(500);
      await swipe(page, [[80, 420]], [[300, 425]]);
      assert.equal(await title(), first, 'and the other way comes back');
      await swipe(page, [[200, 420]], [[180, 424]], 3);
      assert.equal(await title(), first, 'a short pull does nothing');
      await swipe(page, [[300, 380]], [[80, 390]]);
      await page.tap('.step >> nth=0');
      assert.equal(await title(), first, 'a touch right after a swipe counts');
      // Choosing while the mist still closes must open the right sky.
      await page.tap('.step >> nth=1');
      await page.tap('.step >> nth=0');
      await begin(page, 3);
      await page.waitForTimeout(5500);
      const before = await gap(page, 'Vin', 'Sazed');
      await swipe(
        page,
        [
          [150, 330],
          [210, 330],
        ],
        [
          [70, 330],
          [290, 330],
        ],
      );
      await page.waitForTimeout(300);
      const pinched = await gap(page, 'Vin', 'Sazed');
      assert(pinched > before * 1.6, `two fingers zoom (${before} to ${pinched})`);
      await swipe(
        page,
        [
          [150, 300],
          [210, 300],
        ],
        [
          [150, 420],
          [210, 420],
        ],
      );
      await shot('moved');
      await page.tap('#show-all');
      await page.waitForTimeout(1600);
      const framed = await gap(page, 'Vin', 'Sazed');
      assert(
        Math.abs(framed - before) < before * 0.15,
        `the button shows everything again (${before} to ${framed})`,
      );
      await page.tap('#closer');
      await page.waitForTimeout(700);
      assert((await gap(page, 'Vin', 'Sazed')) > framed * 1.25, 'the button zooms');
      await page.tap('#show-all');
      await page.waitForTimeout(1500);
      // From one star to the next, and back.
      await pick(page, 'vin');
      await page.tap('#panel .bond >> nth=0');
      const second = await page.locator('#panel h2').textContent();
      assert.notEqual(second, 'Vin');
      await page.tap('#panel .back');
      assert.equal(await page.locator('#panel h2').textContent(), 'Vin');
      assert.equal(await page.locator('#panel .back').count(), 0);
      await page.goBack();
      await page.waitForSelector('#panel', { state: 'hidden' });
      assert(await page.locator('#home').isHidden(), 'Back closes the sheet and stays in the sky');
      await page.goBack();
      await page.waitForSelector('#home h1');
      // Among the worlds a quick swipe goes to the next one.
      await page.tap('#to-worlds');
      await page.waitForSelector('#cosmere h1');
      await page.waitForTimeout(2500);
      await page.tap('.world >> text=Scadrial');
      await page.waitForTimeout(3000);
      await swipe(page, [[290, 200]], [[90, 205]], 5);
      await page.waitForFunction(() => document.querySelector('#cosmere h1').textContent === 'Roshar');
      // The search finds people of other sagas too, from anywhere.
      await page.tap('#open-search');
      await page.fill('#query', 'vin');
      await page.keyboard.press('Enter');
      await page.waitForSelector('#panel:not([hidden])');
      assert.equal(await page.locator('#panel h2').textContent(), 'Vin');
    },
  },
  reading: {
    context: { viewport: { width: 1440, height: 900 } },
    async run(page, shot) {
      await begin(page, 1, 'no');
      assert(await page.locator('#home').isVisible(), 'the reader can think again');
      await begin(page, 1, 'reading');
      await page.waitForTimeout(6000);
      await shot('book-1');
      assert.equal(await page.locator('.book.open').count(), 1);
      const first = await known(page);
      assert(first.includes('Kelsier') && !first.includes('Zane'));
      await pick(page, 'kelsier');
      const told = await page.locator('#panel').textContent();
      assert(told.includes('Just met') && !told.includes('Dead'), 'nothing about the end');
      assert.equal(await page.locator('#panel a').count(), 0, 'and no link that would tell it');
      await page.waitForTimeout(2600);
      await shot('kelsier');
      await page.reload();
      await page.waitForSelector('.book.open');
      await finish(page, 1);
      await pick(page, 'kelsier');
      assert((await page.locator('#panel').textContent()).includes('Dead'));
      // Names are easy to get wrong, and people are remembered by what they can do.
      await page.click('#open-search');
      await page.fill('#query', 'kelsierr');
      assert.equal((await page.locator('#results .who').allTextContents())[0], 'Kelsier');
      await page.fill('#query', 'inquisitor');
      assert((await page.locator('#results .result').count()) > 0, 'the search reads powers and groups');
    },
  },
  history: {
    context: { viewport: { width: 1280, height: 800 } },
    reading: { 'mistborn-era-1': 3 },
    async run(page) {
      const place = (name) =>
        page.waitForFunction((n) => document.querySelector('#cosmere h1')?.textContent === n, name);
      await page.waitForSelector('.book');
      await page.click('#to-worlds');
      await place('Cosmere Constellations');
      await page.click('.world >> text=Sel');
      await place('Sel');
      await page.click('.next');
      await page.waitForFunction(() => document.querySelector('#cosmere h1').textContent !== 'Sel');
      await page.goBack();
      await place('Cosmere Constellations');
      await page.goForward();
      await page.waitForFunction(
        () => document.querySelector('#cosmere h1').textContent !== 'Cosmere Constellations',
      );
      // Back leaves the worlds from wherever they were entered.
      await page.goBack();
      await page.goBack();
      await page.waitForSelector('#pick-saga', { state: 'visible' });
      assert(await page.locator('#cosmere').isHidden());
      // Somebody in a hurry can cut the journey short.
      await page.click('#to-worlds');
      await page.waitForTimeout(200);
      const start = Date.now();
      await page.keyboard.press('Escape');
      await place('Cosmere Constellations');
      assert(Date.now() - start < 2500, 'a journey can be cut short');
    },
  },
  lowest: {
    context: { viewport: { width: 740, height: 360 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    reading: { 'mistborn-era-1': 3 },
    async run(page, shot) {
      await page.waitForTimeout(6000);
      await shot('sky');
      await pick(page, 'vin');
      await page.waitForTimeout(2500);
      await shot('vin');
      const [star, sheet] = await Promise.all([
        page.locator('#names .name.shown', { hasText: /^Vin$/ }).boundingBox(),
        page.locator('#panel').boundingBox(),
      ]);
      assert(star.x + star.width <= sheet.x + 1, 'the star is beside its card, not under it');
      assert(sheet.width < 740 * 0.55, 'the card leaves room for the sky');
      assert(await noSideScroll(page));
    },
  },
  keys: {
    context: { viewport: { width: 1280, height: 800 } },
    reading: { 'mistborn-era-1': 3, warbreaker: 1 },
    async run(page, shot) {
      await page.waitForSelector('.book');
      await page.click('#to-sagas');
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('.saga-name').textContent(), 'Mistborn: Wax and Wayne');
      await page.waitForTimeout(1800);
      await shot('turned');
      await page.keyboard.press('/');
      await page.fill('#query', 'siri');
      await page.keyboard.press('Enter');
      await page.waitForFunction(() => document.querySelector('#panel h2')?.textContent === 'Siri');
      await page.waitForTimeout(2500);
      await shot('siri');
      await page.keyboard.press('Escape');
      await page.click('#pick-saga');
      await page.click('#saga-list >> text="Mistborn: The Original Trilogy"');
      await page.waitForFunction(() =>
        document.querySelector('#saga-title').textContent.includes('Original'),
      );
      await page.waitForTimeout(4500);
      // The wheel zooms where the pointer is: the star under it stays there.
      const spot = async () => {
        const box = await page.locator('#names .name', { hasText: /^Marsh$/ }).boundingBox();
        return [box.x + box.width / 2, box.y];
      };
      const [x, y] = await spot();
      const wide = await gap(page, 'Marsh', 'Vin');
      await page.mouse.move(x, y - 14);
      await page.mouse.wheel(0, -400);
      await page.waitForTimeout(900);
      const [nx, ny] = await spot();
      assert((await gap(page, 'Marsh', 'Vin')) > wide * 1.3, 'the wheel zooms');
      assert(Math.hypot(nx - x, ny - y) < 45, `the star stays under the pointer (${nx - x}, ${ny - y})`);
    },
  },
  sideways: {
    context: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true },
    reading: { 'stormlight-archive': 5 },
    async run(page, shot) {
      await page.waitForTimeout(4500);
      await pick(page, 'dalinar');
      await page.waitForTimeout(2000);
      await shot('dalinar');
      await page.tap('#to-sagas');
      await page.tap('.stage .enter');
      await page.waitForTimeout(1500);
      await shot('home');
      assert(await noSideScroll(page));
    },
  },
  cosmere: {
    context: { viewport: { width: 1440, height: 900 } },
    reading: { 'mistborn-era-1': 1 },
    async run(page, shot) {
      await page.waitForSelector('.book');
      await page.click('#to-worlds');
      await page.waitForTimeout(900);
      await shot('leaving');
      await page.waitForSelector('#cosmere h1');
      await page.waitForTimeout(5000);
      await shot('worlds');
      assert.equal(await page.locator('.world').count(), 10);
      assert.deepEqual(await touching(page), [], 'every name has room');
      // The figure around a world can be touched too: here the face that breathes it out.
      const breath = await page.locator('.world >> text=Nalthis').boundingBox();
      await page.mouse.click(breath.x + 230, breath.y - 40);
      await page.waitForFunction(() => document.querySelector('#cosmere h1').textContent === 'Nalthis');
      await page.click('.beside >> text=All worlds');
      await page.waitForTimeout(3500);
      await page.click('.world >> text=Sel');
      await page.waitForTimeout(1300);
      await shot('travelling');
      await page.waitForTimeout(2600);
      await shot('sel');
      assert.equal(await page.locator('#cosmere .open').count(), 2, 'two sagas share this world');
      await page.click('.previous');
      await page.waitForTimeout(4000);
      await shot('roshar');
      await page.click('.previous');
      await page.waitForTimeout(4000);
      await shot('scadrial');
      await page.keyboard.press('Escape');
      await page.waitForFunction(
        () => document.querySelector('#cosmere h1').textContent === 'Cosmere Constellations',
      );
      await page.waitForTimeout(3500);
      // Touch the planet itself, to the left of its name.
      const name = await page.locator('.world', { hasText: 'Scadrial' }).boundingBox();
      await page.mouse.click(name.x - 14, name.y + name.height / 2 - 6);
      await page.click('#cosmere .open');
      await page.waitForTimeout(1500);
      await shot('landing');
      await page.waitForSelector('#pick-saga', { state: 'visible' });
      assert.equal(await page.locator('#cosmere').isHidden(), true);
      await page.goBack();
      await page.waitForSelector('#cosmere h1');
      // Going back again while the mist is closing must not leave a broken page.
      // Between here and the first sky there are six places among the worlds.
      await page.evaluate(() => history.go(-6));
      await page.goForward();
      await page.waitForSelector('#cosmere h1');
      await page.goBack();
      await page.waitForSelector('#pick-saga', { state: 'visible' });
    },
  },
  phoneCosmere: {
    context: { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    reading: { 'mistborn-era-1': 1 },
    async run(page, shot) {
      await page.waitForSelector('.book');
      await page.tap('#to-worlds');
      await page.waitForSelector('#cosmere h1');
      await page.waitForTimeout(5000);
      await shot('worlds');
      assert(await noSideScroll(page));
      assert.deepEqual(await touching(page), [], 'every name has room');
      await page.setViewportSize({ width: 740, height: 360 });
      await page.waitForTimeout(2000);
      await shot('sideways');
      assert.deepEqual(await touching(page), [], 'every name has room on its side');
      await page.setViewportSize({ width: 360, height: 740 });
      await page.waitForTimeout(2000);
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
      await begin(page, 1);
      await page.waitForTimeout(1200);
      await shot('book-1');
      assert((await page.locator('#names .name.shown').count()) > 8, 'names are there at once');
      await page.click('#to-worlds');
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
      await page.click('#to-worlds');
      await page.click('.world >> text=Scadrial');
      await shot('worlds');
      await page.click('#cosmere .open');
      await pick(page, 'vin');
      assert.equal(await page.locator('#panel h2').textContent(), 'Vin');
    },
  },
  roshar: {
    context: { viewport: { width: 1440, height: 900 } },
    async run(page, shot) {
      await open(page, 'The Stormlight Archive');
      await page.waitForFunction(() => document.querySelectorAll('#home .choice').length === 5);
      await page.waitForTimeout(2500);
      await shot('home');
      await begin(page, 1);
      await page.waitForTimeout(6500);
      await shot('book-1');
      const first = await known(page);
      assert(first.includes('Shen') && !first.includes('Rlain'), 'the alias covers the name');
      assert(!first.includes('Thaidakar') && !first.includes('Venli'), 'book 1 hides later characters');
      for (const book of [2, 3, 4, 5]) {
        await finish(page, book);
        await page.waitForTimeout(5500);
        await shot(`book-${book}`);
      }
      assert.equal((await known(page)).length, 138);
      await pick(page, 'kaladin');
      await page.waitForTimeout(2600);
      await shot('kaladin');
      // The sky that was open is the one that comes back.
      await page.reload();
      await page.waitForSelector('.book.done:nth-child(5)');
      assert.equal(await page.locator('#saga-title').textContent(), 'The Stormlight Archive');
    },
  },
  phoneRoshar: {
    context: { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    async run(page, shot) {
      await open(page, 'The Stormlight Archive');
      await page.waitForFunction(() => document.querySelectorAll('#home .choice').length === 5);
      await page.waitForTimeout(2500);
      await shot('home');
      assert(await noSideScroll(page));
      await begin(page, 5);
      await page.waitForTimeout(6500);
      await shot('sky');
      await pick(page, 'wit');
      await page.waitForTimeout(2600);
      await shot('wit');
      assert(await noSideScroll(page));
    },
  },
  travellers: {
    context: { viewport: { width: 1440, height: 900 } },
    reading: { 'mistborn-era-1': 3, 'stormlight-archive': 5 },
    async run(page, shot) {
      await page.waitForSelector('.book');
      await pick(page, 'kelsier');
      assert.equal(await page.locator('.sighting').count(), 0, 'nothing says that Kelsier is elsewhere');
      await page.keyboard.press('Escape');
      await page.click('#to-worlds');
      const met = async () => {
        await page.click('.people');
        const names = await page.locator('#saga-list .pick .who').allTextContents();
        await page.keyboard.press('Escape');
        return names;
      };
      assert.deepEqual(await met(), ['Hoid', 'Demoux', 'Felt']);
      await page.waitForTimeout(3500);
      await shot('worlds');
      await page.click('.world >> text=Scadrial');
      await page.selectOption('.choice:has-text("Wax and Wayne") select', '4');
      await page.waitForSelector('#status.shown');
      await page.waitForTimeout(3000);
      await shot('scadrial');
      await page.click('.beside >> text=All worlds');
      assert((await met()).includes('Kelsier'), 'now it can be told');
      for (const [world, saga] of [
        ['Sel', 'Elantris'],
        ['Nalthis', 'Warbreaker'],
        ['Lumar', 'Tress'],
        ['Komashi', 'Yumi'],
        ['Canticle', 'Sunlit'],
      ]) {
        await page.click(`.world >> text=${world}`);
        await page.selectOption(`.choice:has-text("${saga}") select`, '1');
        await page.click('.beside >> text=All worlds');
      }
      await page.waitForTimeout(3000);
      await page.click('.people');
      await page.click('#saga-list >> text="Hoid"');
      await page.waitForTimeout(3000);
      const role = page.locator('.world:has-text("Roshar") .what');
      assert.equal(
        await role.evaluate((e) => getComputedStyle(e).opacity),
        '1',
        'each world says who he was',
      );
      await shot('hoid-on-his-way');
      await page.waitForTimeout(5500);
      await shot('hoid');
      assert.equal(await page.locator('.sighting').count(), 11);
      await page.click('.sighting .who >> text="Wit"');
      await page.waitForFunction(() => document.querySelector('#panel h2')?.textContent === 'Wit');
      await page.waitForTimeout(3000);
      await shot('wit');
      await pick(page, 'thaidakar');
      await page.waitForTimeout(2500);
      await shot('thaidakar');
      await page.click('#panel .sighting >> nth=0');
      await page.waitForTimeout(3000);
      await shot('voyage');
      await page.waitForFunction(() => document.querySelector('#panel h2')?.textContent === 'Kelsier');
      assert.equal(await page.locator('#saga-title').textContent(), 'Mistborn: The Original Trilogy');
      await page.click('#panel >> text=Follow Kelsier');
      await page.waitForSelector('.following h1');
      await page.waitForTimeout(6000);
      await shot('kelsier');
      await page.reload();
      await page.waitForSelector('.book');
      await page.click('#to-worlds');
      assert((await met()).includes('Kelsier'));
    },
  },
  phoneTravellers: {
    context: { viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    reading: {
      'mistborn-era-1': 3,
      'stormlight-archive': 5,
      'mistborn-era-2': 4,
      warbreaker: 1,
      elantris: 1,
    },
    async run(page, shot) {
      await page.waitForSelector('.book');
      await page.tap('#to-worlds');
      await page.waitForSelector('.people');
      await page.waitForTimeout(4000);
      await shot('worlds');
      await page.tap('.people');
      await page.waitForTimeout(500);
      await shot('people');
      await page.tap('#saga-list >> text="Hoid"');
      await page.waitForTimeout(8000);
      await shot('hoid');
      assert(await noSideScroll(page));
      const small = await page.evaluate(() =>
        [...document.querySelectorAll('#cosmere :is(button, select)')]
          .filter((b) => b.getBoundingClientRect().height < 40)
          .map((b) => b.textContent),
      );
      assert.deepEqual(small, [], 'everything is big enough to touch');
      await page.tap('.enter');
      await page.waitForTimeout(3000);
      await page.tap('.world >> text=Scadrial');
      await page.waitForTimeout(3500);
      await shot('scadrial');
      assert(await noSideScroll(page));
    },
  },
};

/** The skies with one visit each: how many books, and how many people at the end. */
const skies = {
  'secret-history': [1, 15],
  'mistborn-era-2': [4, 51],
  elantris: [1, 32],
  'emperors-soul': [1, 8],
  warbreaker: [1, 28],
  'white-sand': [1, 18],
  'shadows-for-silence': [1, 11],
  'sixth-of-the-dusk': [1, 8],
  tress: [1, 15],
  yumi: [1, 15],
  'sunlit-man': [1, 15],
  edgedancer: [1, 13],
  dawnshard: [1, 14],
  emberdark: [1, 20],
};
for (const [id, [books, people]] of Object.entries(skies)) {
  visits[id] = {
    context: { viewport: { width: 1440, height: 900 } },
    reading: { [id]: books },
    saga: id,
    async run(page, shot) {
      await page.waitForSelector('#names .shown');
      await page.waitForTimeout(5000);
      await shot('sky');
      assert.equal((await known(page)).length, people);
      await page.click('#open-legend');
      await page.setViewportSize({ width: 360, height: 740 });
      await page.waitForTimeout(4500);
      await shot('phone');
      assert(await noSideScroll(page));
    },
  };
}

// The longest visits start first, or everything would wait for them at the end.
const long = ['roshar', 'travellers', 'cosmere', 'desktop', 'gestures', 'returning', 'phoneTravellers'];
const order = [...long, ...Object.keys(visits).filter((name) => !long.includes(name))];
const chosen = order
  .filter((name, i) => (only.length ? only.includes(name) : i % parts === part - 1))
  .map((name) => [name, visits[name]]);
const server = await createServer({
  logLevel: 'error',
  server: { port: 5311 },
  cacheDir: 'node_modules/.vite-check',
});
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await launch();
const outcomes = [];
const visit = async ([name, { context, reading, saga, chart, run }]) => {
  const page = await (await browser.newContext(context)).newPage();
  if (reading) {
    await page.addInitScript(
      (saved) =>
        localStorage.getItem('cosmere-constellations-reading') ??
        localStorage.setItem('cosmere-constellations-reading', saved),
      JSON.stringify(reading),
    );
  }
  if (saga) await page.addInitScript((id) => localStorage.setItem('cosmere-constellations-saga', id), saga);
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
    await page.goto(url);
    if (!reading && !chart && name !== 'noWebgl') await pastChart(page);
    await run(page, (shot) => page.screenshot({ path: `screenshots/${name}-${shot}.png` }));
    const real = errors.filter(
      (e) => !/GPU stall|swiftshader|GL Driver Message|Error creating WebGL context/i.test(e),
    );
    assert.deepEqual(real, [], 'the console is clean');
    return [name, 'ok'];
  } catch (error) {
    await page.screenshot({ path: `screenshots/${name}-failed.png` }).catch(() => {});
    return [
      name,
      `FAILED: ${error.message.slice(0, 600)}\n${[...new Set(errors)].join('\n').slice(0, 1500)}`,
    ];
  }
};
const queue = [...chosen];
await Promise.all(
  Array.from({ length: Math.ceil(12 / parts) }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) outcomes.push(await visit(next));
  }),
);
await Promise.all([browser.close(), server.close()]);
for (const [name, outcome] of outcomes) console.log(`${name}: ${outcome}`);
process.exit(outcomes.every(([, o]) => o === 'ok') ? 0 : 1);
