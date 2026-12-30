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
  const page = await read('src/app/demo/page.tsx');
  for (const [, path] of page.matchAll(/(?:src|poster)="(\/demo\/[^"]+)"/g)) assert.ok((await stat(file(`public${path}`))).size > 0);
  const film = await readFile(file('public/demo/smartbook-demo.mp4'));
  assert.ok(film.length < 100 * 1024 * 1024);
  // its index (moov) comes before the pictures (mdat)
  const box = name => film.indexOf(name, 0, 'latin1');
  assert.ok(box('moov') > 0 && box('moov') < box('mdat'));
});
