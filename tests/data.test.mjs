import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const db = JSON.parse(readFileSync(new URL('../data.json', import.meta.url), 'utf8'));
const all = [...db.degrees, ...db.masters];
const ids = new Set(all.map(x => x.id));

test('ids are unique', () => assert.equal(ids.size, all.length));

test('every progression and stream id exists', () => {
  for (const [from, to] of Object.entries(db.prog)) for (const id of [from, ...to]) assert.ok(ids.has(id), id);
  for (const s of [...db.streams, ...db.masterStreams]) for (const c of s.cats) for (const id of c.ids) assert.ok(ids.has(id), id);
});

test('every source is complete', () => {
  for (const s of db.sources) {
    for (const f of ['id', 'name', 'url', 'checked', 'year', 'confirms', 'limits']) assert.ok(s[f], `${s.id}: ${f}`);
    assert.match(s.url, /^https:\/\//);
    assert.match(s.checked, /^\d{4}-\d{2}-\d{2}$/);
    const hits = all.filter(x => (s.entries || []).includes(x.id) || (s.examMatch && new RegExp(s.examMatch).test(x.exam)));
    assert.ok(hits.length, `${s.id} applies to no card`);
    for (const id of s.entries || []) assert.ok(ids.has(id), id);
  }
});

test('lapsed membership routes are not offered as admission routes', () => {
  for (const x of all) assert.doesNotMatch(x.exam, /AMAeSI/, x.id);
});
