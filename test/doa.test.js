import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readings } from '../src/doa/readings.js';
import { favoritesKey, findReadings, groups, readFavorites } from '../src/doa/collection.js';
import { createDailyData, readRecords, recordPrefix } from '../src/lib/records.js';

const search = (q, group = 'Semua', saved) => findReadings(q, group, saved).map(item => item.id);
const bare = text => text.normalize('NFD').replace(/\p{M}/gu, '');

test('All twenty readings have unique ids, Arabic, Rumi, a Malay meaning and an identified source', () => {
  assert.equal(readings.length, 20);
  assert.equal(new Set(readings.map(item => item.id)).size, readings.length);
  for (const item of readings) {
    assert.ok(groups.includes(item.group));
    assert.ok(item.title && item.icon);
    assert.match(item.ar, /\p{Script=Arabic}/u);
    assert.doesNotMatch(item.ar, /[a-z]/i);
    assert.match(item.rumi, /[a-z]/i);
    assert.ok(item.ms.trim().length > 8);
    for (const ref of [item.source, item.related].filter(Boolean)) {
      assert.match(ref.label, /\d/);
      assert.match(ref.url, /^https:\/\/(quran\.com\/ms\/|sunnah\.com\/).+/);
    }
  }
});

test('Yasin 9 is complete and can be found with or without punctuation and diacritics', () => {
  const ayah = readings.find(item => item.id === 'yasin-9');
  assert.equal(ayah.source.url, 'https://quran.com/ms/ya-sin/9');
  assert.equal(bare(ayah.ar), 'وجعلنا من بين ايديهم سدا ومن خلفهم سدا فاغشيناهم فهم لا يبصرون');
  for (const query of ['Wajaalna', 'wajalna', 'Wa Ja‘alnā', 'Yasin 9', 'Yassin', 'وجعلنا', 'min bayni']) {
    assert.deepEqual(search(query), ['yasin-9']);
  }
});

test('Daily activities and common Malay abbreviations match the intended prayers', () => {
  assert.deepEqual(search('doa naik kenderaan'), ['kenderaan']);
  assert.deepEqual(search('tido'), ['tidur', 'bangun']);
  assert.deepEqual(search('bangun tidur'), ['bangun']);
  assert.deepEqual(search('sebelum belajar'), ['belajar']);
  assert.deepEqual(search('masuk tandas'), ['masuk-tandas']);
  assert.deepEqual(search('keluar tandas'), ['keluar-tandas']);
  assert.deepEqual(search('tandas', 'Ilmu'), []);
  assert.deepEqual(search('ilmu', 'Ilmu', ['belajar', 'tidur']), ['belajar']);
  assert.deepEqual(search('', 'Semua', []), []);
  assert.deepEqual(search('nonexistent'), []);
});

test('Bookmarks are separate from daily records and handle damaged data', () => {
  const saved = new Map([[favoritesKey, '["bangun","unknown","bangun"]']]);
  const storage = { length: 1, getItem: key => saved.get(key), key: () => favoritesKey };
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true });
  assert.deepEqual(readFavorites(), ['bangun']);
  assert.deepEqual(readRecords(storage, '2027-01-02').records, {});
  saved.set(favoritesKey, '{unreadable');
  assert.deepEqual(readFavorites(), []);
  delete globalThis.localStorage;
  assert.deepEqual(readFavorites(), []);
});

test('Existing fasting records survive reading, editing a different field and reloading', () => {
  const day = '2027-01-01';
  const fasting = { type: 'Puasa sunat', completed: true };
  const saved = { fasting, qada: { Asar: 2 }, prayers: { Subuh: true } };
  const storage = { length: 1, key: () => recordPrefix + day,
    getItem: key => key === recordPrefix + day ? JSON.stringify(saved) : null };
  const original = readRecords(storage, day).records[day];
  const edited = createDailyData({ ...original, prayers: { ...original.prayers, Isyak: true } });
  assert.deepEqual(edited.fasting, fasting);
  assert.equal(edited.qada.Asar, 2);
  assert.equal(edited.prayers.Subuh, true);
});
