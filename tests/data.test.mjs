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

const card = id => all.find(x => x.id === id);

test('rule changes checked on 30 Dec 2026 stay applied', () => {
  assert.doesNotMatch(card('barch').elig, /\(PCM\)/);
  assert.equal(card('bpt').yrs, '5');
  assert.equal(card('boptom').yrs, '5');
  assert.doesNotMatch(card('bfilm').exam + card('bfilm').institutes, /FTII|SRFTI/);
});

test('eligibility corrections of 31 Dec 2026 stay applied', () => {
  assert.match(card('bfashion').elig, /B\.FTech: 10\+2 with Mathematics/);
  assert.match(card('btech').elig, /Biotechnology/);
  assert.doesNotMatch(card('mbbs').elig, /\(minimum 50%/);
});

test('every card has the fields the page shows', () => {
  for (const x of db.degrees) for (const f of ['n', 'full', 'yrs', 'exam', 'elig', 'desc', 'pay']) assert.ok(x[f], `${x.id}: ${f}`);
  for (const x of db.masters) for (const f of ['n', 'full', 'dur', 'exam', 'elig', 'salary']) assert.ok(x[f], `${x.id}: ${f}`);
});

test('review corrections of 31 Dec 2026 stay applied', () => {
  assert.match(card('law').exam, /CLAT \(NLUs and Delhi University\)/);
  assert.match(card('ipm').institutes, /Ranchi.*Shillong.*Amritsar/);
  assert.doesNotMatch(card('btech_marine').exam, /JEE Advanced/);
  assert.equal(card('bpharm').yrs, '4–6');
  for (const x of all) assert.doesNotMatch(x.institutes, /\(NMI\)|Tata Institute of Social Sciences/, x.id);
});

test('second review corrections stay applied', () => {
  assert.match(card('bdes').elig, /IIT Guwahati and IIT Roorkee need Physics/);
  assert.doesNotMatch(card('bed').exam, /RIE CEE/);
  assert.match(card('ipm').exam, /IIM Ranchi also uses this score/);
});
