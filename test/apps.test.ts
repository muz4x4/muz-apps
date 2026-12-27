import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { APPS, CATEGORIES } from '../src/apps.ts';
import { search } from '../src/search.ts';

const names = (query: string) => search(APPS, query).map((app) => app.name);

test('every app has its own id and an address', () => {
  assert.equal(new Set(APPS.map((app) => app.id)).size, APPS.length);
  for (const app of APPS) assert.match(`${app.id} ${app.path}`, /^[a-z0-9-]+ [\w-]+\/([\w-]+\.html)?$/);
});

test('every category has an app', () => {
  for (const name of CATEGORIES) assert.ok(APPS.some((app) => app.category === name), name);
});

test('every picture is there, and none is left over', () => {
  const used = APPS.flatMap((app) => app.shots.map((shot) => shot.file));
  for (const file of used) assert.ok(existsSync(`public/shots/${file}`), file);
  assert.deepEqual(readdirSync('public/shots').sort(), [...new Set(used)].sort());
});

test('search needs every word, in any order and any capitals', () => {
  assert.deepEqual(names('BANK statements'), ['Muz Spend Analyser']);
  assert.deepEqual(names("hold'em"), names('hold’em'));
  assert.equal(names('').length, APPS.length);
  assert.deepEqual(names('nosuchapp'), []);
});

test('no email address or key is published', () => {
  for (const file of globSync(['src/*', 'public/*.{html,css}', '*.md'])) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /[\w.+-]+@[\w-]+\.\w|AIza[\w-]{20}|gh[a-z]_\w{20}|sk-[\w-]{20}|PRIVATE KEY/, file);
  }
});
