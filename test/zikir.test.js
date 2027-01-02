import test from 'node:test';
import assert from 'node:assert/strict';
import { createDailyData, readRecords, recordPrefix } from '../src/lib/records.js';
import { choices, getCount, nameFor, readDhikr, updateDhikr, zikirList } from '../src/zikir/counts.js';
import { getReading, newSession, wiridStep } from '../src/wirid/session.js';
import { sequences } from '../src/wirid/readings.js';

const add = (book, name, amount) => updateDhikr(book, { type: 'add', name, amount });
function reader(initial = readDhikr()) {
  let session = newSession();
  let book = initial;
  function apply(action) {
    const { next, change } = wiridStep(session, action);
    session = next;
    if (change) book = updateDhikr(book, change);
  }
  return {
    get day() { return book; },
    get current() { return getReading(session); },
    tap(line = 0, by = 1) { apply({ type: 'count', line, by }); },
    go(type, value) { apply({ type, value }); },
  };
}

test('A legacy count becomes one manual entry, including custom names, without counting it twice', () => {
  const day = readDhikr({ name: ' Astagfirullah ', count: '25', target: 50 });
  assert.deepEqual(getCount(day, 'Istighfar'), { name: 'Istighfar', manual: 25, wirid: 0, target: 50 });
  assert.equal(nameFor('Astaghfirullah'), 'Istighfar');
  assert.equal(nameFor('Subḥānallāh'), 'Tasbih');
  const old = readDhikr({ name: 'Zikir lama', count: 7, target: 20 });
  assert.equal(zikirList(old).at(-1).total, 7);
  const mixed = add(old, 'Tasbih', 3);
  assert.equal(readDhikr(JSON.parse(JSON.stringify(mixed))).count, 10);
  assert.equal(getCount(mixed, 'Zikir lama').target, 20);
  assert.equal(getCount(mixed, 'Tasbih').target, 100);
});

test('Typed amounts and taps add up per type, independently of a personal target', () => {
  let book = add(readDhikr(), 'Alhamdulillah', '33');
  book = updateDhikr(book, { type: 'target', name: 'Tahmid', amount: 33 });
  book = add(add(book, 'Tahmid', 1), 'Takbir', 12);
  assert.equal(book.count, 46);
  assert.equal(getCount(book, 'Tahmid').manual, 34);
  assert.equal(getCount(book, 'Tahmid').target, 33);
  assert.equal(getCount(book, 'Takbir').manual, 12);
  for (const bad of [0, -1, 0.5, '1e3', '33.4', '0x10', '', ' ', NaN, Infinity, Number.MAX_SAFE_INTEGER]) {
    assert.equal(add(book, 'Tasbih', bad), book);
  }
  assert.equal(updateDhikr(book, { type: 'target', name: 'Tahmid', amount: 0 }), book);
  assert.equal(updateDhikr(book, { type: 'undo', name: 'Tasbih' }), book);
  assert.equal(updateDhikr(book, { type: 'undo', name: 'Takbir' }).count, 45);
});

test('User-defined recitations are selectable with no spelling duplicates', () => {
  let book = updateDhikr(readDhikr(), { type: 'create', name: '  Zikir  saya ' });
  const fresh = readDhikr(book);
  assert.equal(fresh.name, 'Zikir saya');
  book = add(fresh, 'zikir saya', 6);
  assert.equal(getCount(book, 'Zikir saya').manual, 6);
  assert.equal(updateDhikr(book, { type: 'create', name: 'ASTAGHFIRULLAH' }), book);
  assert.equal(zikirList(book).length, choices.length + 1);
});

test('Every counter in both guides credits the matching entry, never the currently selected recitation', () => {
  const r = reader(add(readDhikr(), 'Selawat', 10));
  for (const [mode, steps] of Object.entries(sequences)) {
    r.go('select', mode);
    steps.forEach((step, i) => {
      r.go('jump', i);
      step.lines.forEach((line, j) => {
        if (!line.count) return;
        assert.ok(choices.some(c => c.name === line.label), line.label);
        const start = getCount(r.day, line.label).wirid;
        for (let n = 0; n < line.count + 2; n++) r.tap(j);
        assert.equal(getCount(r.day, line.label).wirid, start + line.count);
        r.tap(j, -1);
        assert.equal(getCount(r.day, line.label).wirid, start + line.count - 1);
      });
    });
  }
  assert.equal(getCount(r.day, 'Tasbih').wirid, 64);
  assert.equal(getCount(r.day, 'Istighfar').wirid, 4);
  assert.equal(getCount(r.day, 'Selawat').manual, 10);
  assert.equal(r.day.count, 10 + 4 + 64 * 3 + 2 + 2);
});

test('Only successful taps change the day. Navigation, finishing and restarting keep the totals', () => {
  const r = reader(add(readDhikr(), 'Istighfar', 10));
  r.tap(0, -1);
  for (let n = 0; n < 6; n++) r.tap();
  assert.equal(r.day.count, 13);
  r.go('select', 'panjang');
  r.tap();
  r.go('select', 'pendek');
  r.go('select', 'doa');
  r.tap();
  r.go('restart');
  assert.equal(r.day.count, 14);
  r.tap(0, -1);
  r.tap();
  assert.equal(r.day.count, 15);
  const corrected = updateDhikr(r.day, { type: 'reset', name: 'Istighfar' });
  assert.equal(corrected.count, 5);
  assert.equal(updateDhikr(corrected, { type: 'undo', name: 'Istighfar' }), corrected);
  const again = reader(corrected);
  again.tap(0, -1);
  assert.equal(again.day.count, 5);
});

test('Reducing a guide target never removes completed recitations', () => {
  const r = reader();
  r.go('select', 'panjang');
  r.go('jump', 2);
  r.go('target', 7);
  for (let n = 0; n < 7; n++) r.tap();
  r.go('target', 3);
  assert.equal(r.current.counts['Doa perlindungan'], 3);
  assert.equal(getCount(r.day, 'Doa perlindungan').wirid, 7);
});

test('Dates, manual counts, wirid and other ibadah data survive a local storage round trip', () => {
  const r = reader(add(readDhikr(), 'Istighfar', 25));
  r.tap();
  const old = createDailyData({ dhikr: r.day, prayers: { Subuh: true }, fasting: { completed: true } });
  const now = createDailyData();
  const storage = new Map([[recordPrefix + '2027-01-01', JSON.stringify(old)], [recordPrefix + '2027-01-02', JSON.stringify(now)]]);
  const { records } = readRecords({ length: 2, key: i => [...storage.keys()][i], getItem: k => storage.get(k) }, '2027-01-02');
  assert.deepEqual(records['2027-01-01'], old);
  assert.equal(records['2027-01-01'].dhikr.count, 26);
  assert.equal(records['2027-01-02'].dhikr.count, 0);
});
