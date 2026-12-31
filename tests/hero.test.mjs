// The home page's hero: its words, and no button of its own (the navbar and the footer have one).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('the hero says "in one web app" and has no Start free button', async () => {
  const home = await readFile(new URL('../public/home/index.html', import.meta.url), 'utf8');
  const hero = home.match(/<section class="hero hx"[\s\S]*?<\/section>/)[0];
  assert.match(hero, /All your study material <em>in one web app\.<\/em>/);
  assert.doesNotMatch(hero, /Start free/);
  assert.match(home.match(/<header class="nav[\s\S]*?<\/header>/)[0], /Start free/);
});
