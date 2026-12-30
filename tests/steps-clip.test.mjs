// The three-step clip on the home page, in a real browser: what it shows, that its hours add up, and that nothing is cut off.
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

// reduced motion: the clock stands still and only moves when a test sets it
async function open(t, width = 1440, height = 900, reducedMotion = 'reduce') {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  t.after(async () => { await page.close(); assert.deepEqual(errors, []); });
  await page.goto(url);
  await page.locator('.sc__win').scrollIntoViewIfNeeded();
  return page;
}
const seek = (page, s) => page.evaluate(s => document.querySelector('.sc').__seek(s), s);
// the text of the open view, without the parts that are hidden at this second
const seen = page => page.evaluate(() => {
  const parts = [], walk = n => { if (n.nodeType === 3) parts.push(n.data); else if (+getComputedStyle(n).opacity) n.childNodes.forEach(walk); };
  walk(document.querySelector('.sc__view.is-on'));
  return parts.join(' ').replace(/\s+/g, ' ');
});

describe('three-step clip', { concurrency: true }, () => {
  test('a chapter is switched into the exam portions, then its date is kept', async t => {
    const page = await open(t);
    await seek(page, 6.5);
    let text = await seen(page);
    assert.match(text, /0 of 3 completed · LP 68h/);
    assert.equal(text.match(/In exam/g).length, 3);
    await seek(page, 8);
    text = await seen(page);
    assert.match(text, /Keep 14 Jan 2027/);
    assert.match(text, /0 of 4 completed · LP 95h/);
    assert.equal(text.match(/In exam/g).length, 4);
    await seek(page, 10.4);
    assert.doesNotMatch(await seen(page), /Keep/);
    for (const width of [1440, 1152, 360]) {   // the button never covers the date it keeps
      await page.setViewportSize({ width, height: 900 });
      assert.ok(await page.evaluate(() => document.querySelector('.sc__keep').getBoundingClientRect().top >= document.querySelector('.sc__ask1 b').getBoundingClientRect().bottom - 3), `${width}px`);
    }
  });

  test('the hours add up across the screens', async t => {
    const page = await open(t);
    const hours = sel => page.locator(sel).allTextContents().then(a => a.map(x => parseFloat(x.replace(/[^\d.]/g, ''))));
    const sum = a => a.reduce((x, y) => x + y, 0);
    assert.equal(sum(await hours('.sc__hrs')), 95);
    assert.equal(sum(await hours('.sc__lp small')), 95);
    const week = await hours('.sc__key b');
    assert.equal(sum(week), 168);
    await seek(page, 28.8);
    const plan = await seen(page);
    assert.match(plan, new RegExp(`Total hours left ${week[0] * 4}\\.0h`));       // 28 days = 4 weeks
    assert.match(plan, new RegExp(`\\+${week[0] * 4 - 95}\\.0h Surplus`));
    await seek(page, 35);
    assert.match(await seen(page), /39 % 1 of 4 Completed ✓ 36\.9 of 95 hours done/);   // 18 h + 70% of 27 h
  });

  test('the cursor points at the control it clicks', async t => {
    const page = await open(t);
    for (const [s, sel] of [[3.8, '.sc__act'], [6.8, '.sc__copy'], [8.5, '.sc__keep'], [12, '.sc__idx .sc__bk:nth-of-type(1)'], [21, '.sc__idx .sc__bk:nth-of-type(4)'], [30.7, '.sc__grab']]) {
      await seek(page, s);
      assert.ok(await page.evaluate(sel => {
        const c = document.querySelector('.sc__cur').getBoundingClientRect(), b = document.querySelector(sel).getBoundingClientRect();
        return c.left >= b.left && c.left <= b.right && c.top >= b.top && c.top <= b.bottom;
      }, sel), sel);
    }
  });

  for (const [w, h] of [[1440, 900], [1280, 720], [1152, 800], [820, 1100], [390, 844], [360, 740]]) test(`nothing is cut off at ${w}px`, async t => {
    const page = await open(t, w, h);
    for (const s of [4.6, 6.5, 8, 10.4, 11.5, 28.8, 35]) {
      await seek(page, s);
      assert.deepEqual(await page.evaluate(() => {
        const view = document.querySelector('.sc__view.is-on'), out = [], name = e => `${e.className || e.tagName}: ${e.textContent.trim().slice(0, 30)}`;
        for (const e of view.querySelectorAll('.sc__box, .sc__panel, .sc__row, .sc__date, .sc__stat, .sc__week, .sc__focus > div, .sc__strip'))
          if (e.offsetWidth && (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)) out.push(name(e));
        // the PDF page is meant to run out of the drop box, a book's picture past the window's bottom
        const v = view.getBoundingClientRect();
        for (const e of view.querySelectorAll('*')) { const b = e.getBoundingClientRect(); if (b.width && !e.closest('.sc__sheet, .sc__books') && (b.right > v.right + 1 || b.bottom > v.bottom + 1)) out.push('outside ' + name(e)); }
        return out;
      }), [], `second ${s}`);
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  });

  for (const width of [1440, 1152, 820, 390, 360]) test(`each book opens as the app's own screen at ${width}px`, async t => {
    const page = await open(t, width);
    for (const [i, s, name] of [[0, 14, 'tb'], [1, 17, 'byt'], [2, 20, 'nb'], [3, 24, 'wb']]) {
      await seek(page, s);
      await page.waitForFunction(i => { const g = document.querySelectorAll('.sc__book img')[i]; return g.complete && g.naturalWidth; }, i, { timeout: 5000 });
      const at = await page.evaluate(i => {
        const box = document.querySelector('.sc__books').getBoundingClientRect(), all = [...document.querySelectorAll('.sc__book')], b = all[i], img = b.querySelector('img'), r = img.getBoundingClientRect();
        return { src: img.currentSrc.split('/').pop(), top: all.findLastIndex(e => getComputedStyle(e).opacity === '1') === i, sharp: img.naturalWidth / r.width,
          fills: r.height / box.height, wide: Math.abs(r.width - document.querySelector('.sc__body').clientWidth) < 1, open: [...document.querySelectorAll('.sc__idx .sc__bk')].map(e => e.classList.contains('is-on')) };
      }, i);
      assert.equal(at.src, `book-${name}${width < 768 ? '-m' : ''}.webp`);
      assert.ok(at.top && at.wide && at.sharp >= 1.9 && at.fills > (i < 2 ? .7 : .95), JSON.stringify(at));   // on top, edge to edge, sharp on a 2x screen; under a book's page there is only more white page
      assert.equal(await page.evaluate(() => new Set([...document.querySelectorAll('.sc__idx .sc__bk')].map(e => e.offsetTop)).size), 1);   // the four buttons in one row
      assert.deepEqual(at.open, [0, 1, 2, 3].map(k => k === i));
    }
  });

  test('it plays by itself, and a step jumps to its screen', async t => {
    const page = await open(t, 1440, 900, 'no-preference');
    await page.locator('.sc__step').nth(1).click();
    await page.waitForFunction(() => document.querySelector('.sc__idx .sc__bk').classList.contains('is-on'), null, { timeout: 10000 });
    assert.equal(await page.locator('.sc__step[aria-current] strong').textContent(), 'Study from four books');
  });
});
