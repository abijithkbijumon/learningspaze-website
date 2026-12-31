// The home page's Notebook and Workbook cards and the Problem 1 pile, in a real browser.
import { describe, it as test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { chromium } from 'playwright';

const PUBLIC = new URL('../public', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png' };
let server, browser, url;
before(async () => {
  server = createServer(async (req, res) => {
    try {
      const path = new URL(req.url, 'http://x').pathname, body = await readFile(PUBLIC + path);
      res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  url = `http://127.0.0.1:${server.address().port}/home/index.html`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

async function open(t, options = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, ...options });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  t.after(async () => { await page.close(); assert.deepEqual(errors, []); });
  await page.goto(url);
  return page;
}
const stage = (page, book, s) => page.waitForSelector(`[data-ix="${book}"][data-stage="${s}"]`, { timeout: 20000 });
const texts = (page, sel) => page.locator(sel).allTextContents();

// each test has its own page, so they run side by side
describe('home cards', { concurrency: true }, () => {
test('both cards open on the same index, then mark topics and exercises', async t => {
  const page = await open(t);
  await page.locator('.fan').scrollIntoViewIfNeeded();
  const nb = await texts(page, '[data-ix=notebook] .ix__row'), wb = await texts(page, '[data-ix=workbook] .ix__row');
  assert.equal(nb.length, 9);
  assert.deepEqual(nb, wb);
  assert.ok(await page.locator('.ix__row').evaluateAll(rows => rows.every(r => r.offsetWidth <= r.closest('.ix__clip').clientWidth && r.scrollWidth <= r.clientWidth)), 'index rows stay inside the card');
  await Promise.all([stage(page, 'notebook', 'picked'), stage(page, 'workbook', 'picked')]);
  assert.ok((await texts(page, '[data-ix=notebook] .is-hit')).every(r => /^3\.\d/.test(r)));
  assert.deepEqual((await texts(page, '[data-ix=workbook] .is-hit')), ['Exercises46']);
});

for (const [width, least] of [[1600, 330], [1440, 290], [1280, 270], [1140, 250], [1024, 230], [390, 270]]) test(`the four book cards are at least ${least}px wide at ${width}px, and none is cut off`, async t => {
  const page = await open(t, { viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const cards = await page.locator('.fan__card').evaluateAll(els => els.map(el => {
    const r = el.getBoundingClientRect();
    el.style.transition = 'none'; el.style.transform = 'none';
    const w = el.getBoundingClientRect().width;
    el.style.transform = '';
    return { left: r.left, right: r.right, w };
  }));
  assert.equal(cards.length, 4);
  for (const c of cards) assert.ok(c.w >= least, `${c.w}px`);
  if (width >= 1024) assert.ok(cards[0].left >= 0 && cards[3].right <= width, JSON.stringify(cards));
  else assert.ok(cards[0].left >= 0 && cards[0].right <= width);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test('all four cards show the same chapter', async t => {
  const page = await open(t);
  await page.locator('.fan').scrollIntoViewIfNeeded();
  const topic = (await page.locator('.scan .fan__h').textContent()).toLowerCase();
  assert.match(await page.locator('.byt__page').textContent(), /projectile/i);
  for (const b of ['notebook', 'workbook']) {
    assert.equal(await page.locator(`[data-ix=${b}] .fan__h`).textContent(), 'Physics · 3 Motion in a Plane');
    assert.ok((await texts(page, `[data-ix=${b}] .ix__row span`)).some(r => r.toLowerCase() === topic), `${b} index has ${topic}`);
  }
});

test('a page is read before its question appears, and the run ends on three questions', async t => {
  const page = await open(t);
  await page.locator('.fan').scrollIntoViewIfNeeded();
  await stage(page, 'notebook', 'read');
  assert.equal(await page.locator('[data-ix=notebook] .ix__qs li').count(), 0);
  assert.match(await page.locator('[data-ix=notebook] .ix__state').textContent(), /^Reading p\. 38$/);
  await Promise.all(['notebook', 'workbook'].map(b => stage(page, b, 'done')));
  for (const b of ['notebook', 'workbook']) assert.equal(await page.locator(`[data-ix=${b}] .ix__qs li`).count(), 3);
});

test('reduced motion: finished lists inside their cards, full pile', async t => {
  const page = await open(t, { reducedMotion: 'reduce' });
  for (const b of ['notebook', 'workbook']) {
    assert.equal(await page.locator(`[data-ix=${b}]`).getAttribute('data-stage'), 'done');
    assert.equal(await page.locator(`[data-ix=${b}] .ix__qs li`).count(), 3);
    assert.ok(await page.locator(`[data-ix=${b}]`).evaluate(c => { const f = c.querySelector('.fan__ask'); return c.querySelector('.ix__clip').offsetTop + f.offsetTop + f.offsetHeight <= c.clientHeight - 8; }), `${b} fits`);
  }
  assert.equal(await page.locator('.pile__it.is-in').count(), 10);
  assert.doesNotMatch(await page.locator('.pile').innerText(), /doubt|places? to look/);
});

test('the pile starts with only the textbook and grows; a phone has no sideways scroll', async t => {
  const page = await open(t, { viewport: { width: 390, height: 844 } });
  assert.equal(await page.locator('.pile__it.is-in').count(), 0);
  await page.locator('.pile').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelectorAll('.pile__it.is-in').length === 10, null, { timeout: 20000 });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});
});
