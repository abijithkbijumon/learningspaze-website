// The home page's hero: its words, no button of its own (the navbar and the footer have one), and its clips in a real browser.
import { describe, it as test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { chromium } from 'playwright';

const PUBLIC = new URL('../public', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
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

async function open(t, width, reducedMotion = 'reduce') {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  t.after(async () => { await page.close(); assert.deepEqual(errors, []); });
  await page.goto(url);
  await page.locator('.hx__stage').scrollIntoViewIfNeeded();
  return page;
}

test('the hero says "in one web app" and has no Start free button', async () => {
  const home = await readFile(new URL('../public/home/index.html', import.meta.url), 'utf8');
  const hero = home.match(/<section class="hero hx"[\s\S]*?<\/section>/)[0];
  assert.match(hero, /All your study material <em>in one web app\.<\/em>/);
  assert.doesNotMatch(hero, /Start free/);
  assert.match(home.match(/<header class="nav[\s\S]*?<\/header>/)[0], /Start free/);
});

describe('hero clips', { concurrency: true }, () => {
  const NAMES = ['From a doubt to practice', 'Build Your Textbook', 'Solve in the Workbook'];
  const shown = page => page.locator('.hc.is-shown').evaluateAll(els => els.map(el => el.dataset.clip));

  test('the arrows go round the three clips both ways, and say where they lead', async t => {
    const page = await open(t, 1440);
    const next = page.locator('.hx__arrow--next'), prev = page.locator('.hx__arrow--prev');
    assert.deepEqual(await shown(page), [NAMES[0]]);
    assert.equal(await next.getAttribute('aria-label'), `Next clip: ${NAMES[1]}`);
    for (const n of [1, 2, 0]) { await next.click(); assert.deepEqual(await shown(page), [NAMES[n]]); }
    await prev.click();
    assert.deepEqual(await shown(page), [NAMES[2]]);
    assert.equal(await page.locator('.hx__said').textContent(), `Clip 3 of 3: ${NAMES[2]}`);
  });

  test('a clip that ends hands over to the next; paused, an arrow opens a finished picture that stays', async t => {
    const page = await open(t, 1440, 'no-preference');
    await page.locator('.hx__arrow--next').click();
    assert.equal(await page.locator('.hc--byt .is-now').textContent(), 'Textbook');
    await page.evaluate(() => document.querySelector('.hc--byt').__seek(16.2));
    await page.waitForSelector('.hc--wb.is-shown', { timeout: 8000 });
    await page.locator('.hx__stage > .loop-pause').click();
    await page.locator('.hx__arrow--prev').click();
    assert.equal(await page.locator('.hc--byt .is-now').textContent(), 'Handbook');
    await page.waitForTimeout(3500);
    assert.deepEqual(await shown(page), [NAMES[1]]);
  });

  for (const width of [1440, 1280, 1152, 1024, 820, 390, 360]) test(`nothing is cut off and the arrows are clear of the window at ${width}px`, async t => {
    const page = await open(t, width);
    const boxes = await page.evaluate(() => ['.hx__stage', '.hc.is-shown', '.hx__arrow--prev', '.hx__arrow--next'].map(s => { const r = document.querySelector(s).getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }));
    const [stage, win, ...arrows] = boxes;
    for (const a of arrows) {
      assert.ok(a.l >= stage.l && a.r <= stage.r && a.b <= stage.b, 'in the green');
      assert.ok(a.r <= win.l || a.l >= win.r || a.t >= win.b, 'beside or under the window');
    }
    for (const [i, times] of [[1, [1, 4, 9, 14]], [2, [6.9, 9, 14.8, 19]]]) {
      await page.locator('.hx__arrow--next').click();
      for (const s of times) {
        const bad = await page.evaluate(([i, s]) => {
          const root = document.querySelectorAll('.hc')[i], body = root.querySelector('.hc__body').getBoundingClientRect();
          root.__seek(s);
          return [...root.querySelectorAll('.hc__lvl, .hc__sheet.is-on, .hc__prob, .hc__ans, .hc__side.is-on, .hc__wtools')].filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > body.bottom + 1).map(e => `${e.className} ${e.scrollHeight - e.clientHeight} ${e.scrollWidth - e.clientWidth} ${e.getBoundingClientRect().bottom - body.bottom}`);
        }, [i, s]);
        assert.deepEqual(bad, [], `clip ${i + 1} at ${s}s`);
      }
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  });
});
