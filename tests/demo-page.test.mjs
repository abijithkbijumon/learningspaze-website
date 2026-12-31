// The Demo link of both navbars (the static home page has its own) and the film it leads to.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const file = path => new URL(`../${path}`, import.meta.url);
const read = path => readFile(file(path), 'utf8');

test('both navbars link to /demo, in the same tab', async () => {
  const nav = (await read('public/home/index.html')).match(/<nav class="nav__links"[\s\S]*?<\/nav>/)[0];
  const link = nav.match(/<a [^>]*href="\/demo"[^>]*>Demo<\/a>/)?.[0];
  assert.ok(link);
  assert.doesNotMatch(link, /target=/);
  assert.match(await read('src/components/Navbar.tsx'), /\{ href: "\/demo", label: "Demo" \}/);
});

test("the page's film and cover exist, and the film is small enough for GitHub and can start before it is all loaded", async () => {
  const page = await read('public/home/demo.html');
  for (const [, path] of page.matchAll(/(?:src|poster)="(\/demo\/[^"]+)"/g)) assert.ok((await stat(file(`public${path}`))).size > 0);
  const film = await readFile(file('public/demo/smartbook-demo.mp4'));
  assert.ok(film.length < 100 * 1024 * 1024);
  // its index (moov) comes before the pictures (mdat)
  const box = name => film.indexOf(name, 0, 'latin1');
  assert.ok(box('moov') > 0 && box('moov') < box('mdat'));
});

test("/demo is served with the home page's theme, nav and footer", async () => {
  const [home, demo] = await Promise.all(['index', 'demo'].map(name => read(`public/home/${name}.html`)));
  assert.match(await read('next.config.ts'), /source: "\/demo", destination: "\/home\/demo\.html"/);
  const part = (html, re) => html.match(re)[0];
  for (const re of [/<html [^>]*>/, /<style>[\s\S]*?<\/style>/, /<link href="https:\/\/fonts[^>]*>/]) assert.equal(part(demo, re), part(home, re));
  // same nav and footer; on /demo the links to home sections lead back to the home page
  const same = html => html.replace(' aria-current="page"', '').replace(/href="(?:\/|#top)"/g, 'href="/"').replace(/href="\/#/g, 'href="#');
  for (const re of [/<nav class="nav__links"[\s\S]*?<\/nav>/, /<footer[\s\S]*?<\/footer>/]) assert.equal(same(part(demo, re)), same(part(home, re)));
  assert.doesNotMatch(demo, /href="#(?!top")/);
});
