/*
 * Paints the constellations of the worlds and saves them where the site finds them.
 *
 *   npm run paint                    every figure
 *   npm run paint -- roshar sel      only these
 */
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import { FIGURES } from './figures.js';

const wanted = process.argv.slice(2);
const names = wanted.length ? wanted : Object.keys(FIGURES);
const server = await createServer({ logLevel: 'error', server: { port: 5390, hmr: false } });
await server.listen();
const browser = await chromium
  .launch({ channel: 'chrome' })
  .catch(() => chromium.launch({ channel: 'msedge' }));
const context = await browser.newContext();
await context.route('**/art/blank', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html>' }));

const paint = async (name) => {
  const page = await context.newPage();
  page.on('pageerror', (e) => console.error(name, e.message));
  await page.goto(`${server.resolvedUrls.local[0]}art/blank`);
  const { image, ...figure } = await page.evaluate(async (id) => {
    const { FIGURES: figures } = await import('/art/figures.js');
    const { p, world, stars, lines, core } = figures[id]();
    const full = p.panels();
    const small = new OffscreenCanvas(Math.round(p.width), Math.round(p.height) * 3);
    const c = small.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(full, 0, 0, small.width, small.height);
    const blob = await small.convertToBlob({ type: 'image/webp', quality: 0.8 });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let text = '';
    for (let i = 0; i < bytes.length; i += 4096) text += String.fromCharCode(...bytes.subarray(i, i + 4096));
    const place = ([x, y]) => [Math.round(x + p.left), Math.round(y + p.top)];
    // The world is the first star.
    const pairs = lines.map((pair) => pair.map((n) => (n === 'w' ? 0 : n + 1)));
    return {
      image: btoa(text),
      size: [p.width, p.height],
      stars: [world, ...stars].map(place),
      lines: pairs,
      core,
    };
  }, name);
  await page.close();
  await writeFile(`src/scene/figures/${name}.webp`, Buffer.from(image, 'base64'));
  await writeFile(`src/scene/figures/${name}.json`, `${JSON.stringify(figure)}\n`);
  console.log(name, `${Math.round((image.length * 0.75) / 1024)} kB`);
};

// Three at a time are enough to keep the computer free for other things.
const queue = [...names];
await Promise.all(
  [1, 2, 3].map(async () => {
    while (queue.length) await paint(queue.shift());
  }),
);
await browser.close();
await server.close();
process.exit(0);
