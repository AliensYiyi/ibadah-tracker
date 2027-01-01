import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDays, calendarDays, dayStatus, monthStart, prayerHistory, prayerNames, qadaCount,
} from '../src/lib/prayers.js';
import { createDailyData, readRecords, recordPrefix, trackingKey } from '../src/lib/records.js';

const first = '2026-12-29';
const yesterday = '2026-12-31';
const today = '2027-01-01';

function day(missed = [], qada = {}) {
  const record = createDailyData({ qada });
  for (const name of prayerNames) record.prayers[name] = !missed.includes(name);
  return record;
}

test('No opening debt, no advance debt for today, and no records before start or after today', () => {
  const records = { [first]: day(), '2027-01-02': day([], { Subuh: 4 }) };
  const history = prayerHistory(records, today, today);
  assert.equal(history.total, 0);
  assert.equal(history.streak, 0);
  assert.deepEqual(dayStatus(yesterday, null, history).missing, []);
  assert.deepEqual(dayStatus(today, null, history).missing, []);
  assert.deepEqual(dayStatus('2027-01-02', null, history).missing, []);
});

test('Every unlogged past day adds five even if the app was not open over New Year', () => {
  const history = prayerHistory({}, first, today);
  assert.equal(history.total, 15);
  assert.deepEqual(Object.values(history.balances), [3, 3, 3, 3, 3]);
  assert.deepEqual(dayStatus(yesterday, undefined, history).missing, prayerNames);
  assert.deepEqual(Object.values(history.oldest), Array(5).fill(first));
});

test('An Isyak payment cannot clear Subuh, and editing a Subuh payment restores that debt', () => {
  const records = { [yesterday]: day(['Subuh']), [today]: createDailyData({ qada: { Isyak: 1 } }) };
  const recalculate = () => prayerHistory(records, yesterday, today);
  assert.deepEqual(Object.values(recalculate().balances), [1, 0, 0, 0, 0]);
  records[today].qada.Subuh = 1;
  assert.equal(recalculate().total, 0);
  assert.deepEqual(recalculate().paidOn[yesterday], { Subuh: today });
  assert.equal(records[yesterday].prayers.Subuh, false);
  records[today].qada.Subuh = 0;
  assert.equal(recalculate().total, 1);
  records[yesterday].prayers.Subuh = true;
  assert.equal(recalculate().total, 0);
});

test('Multiple payments settle oldest matching dates first and leave other times visible', () => {
  const records = {
    [first]: day(['Subuh', 'Asar']),
    '2026-12-30': day(['Subuh']),
    [yesterday]: day(['Subuh']),
    [today]: day([], { Subuh: 2 }),
  };
  const history = prayerHistory(records, first, today);
  assert.equal(history.total, 2);
  assert.equal(history.oldest.Subuh, yesterday);
  assert.equal(history.oldest.Asar, first);
  assert.deepEqual(dayStatus(first, records[first], history).missing, ['Asar']);
  assert.equal(history.paidOn[first].Subuh, today);
  assert.equal(history.paidOn['2026-12-30'].Subuh, today);
  assert.equal(history.streak, 1);
});

test('Same-day qada can settle that day after midnight, extra payments never prepay later dates', () => {
  const records = {
    [first]: day(['Subuh'], { Subuh: 10 }),
    '2026-12-30': day(),
    [yesterday]: day(['Subuh']),
  };
  const history = prayerHistory(records, first, today);
  assert.equal(history.total, 1);
  assert.equal(history.oldest.Subuh, yesterday);
  assert.equal(history.paidOn[first].Subuh, first);
});

test('Streak survives an unfinished today, counts today at 5/5 and breaks on a missed day', () => {
  const records = { [first]: day(), '2026-12-30': day(), [yesterday]: day(), [today]: day(['Isyak']) };
  const getStreak = () => prayerHistory(records, first, today).streak;
  assert.equal(getStreak(), 3);
  records[today].prayers.Isyak = true;
  assert.equal(getStreak(), 4);
  delete records['2026-12-30'];
  assert.equal(getStreak(), 2);
  records[yesterday] = day(['Asar'], { Asar: 1 });
  assert.equal(getStreak(), 1);
});

test('Calendar starts on Monday, handles short months, leap days and year boundaries', () => {
  const week = calendarDays(today, false);
  assert.equal(week[0], '2026-12-28');
  assert.equal(week.at(-1), '2027-01-03');
  assert.equal(monthStart(today, -1), '2026-12-01');
  assert.equal(calendarDays('2027-02-01', true).length, 28);
  assert.equal(calendarDays('2026-08-31', true).length, 42);
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(prayerHistory({}, '2028-02-28', '2028-03-01').total, 10);
});

test('Migrate from earliest valid existing record, honour saved start and keep other records intact', () => {
  const entries = new Map([
    ['other', '{}'],
    [recordPrefix + '2025-02-30', '{}'],
    [recordPrefix + '2025-02-25', 'bad json'],
    [recordPrefix + yesterday, JSON.stringify({ prayers: { Subuh: 'Selesai' }, quran: { pages: '6' } })],
    [recordPrefix + today, JSON.stringify({ qada: { Zohor: '2' } })],
  ]);
  const storage = {
    get length() { return entries.size; },
    key: (index) => [...entries.keys()][index],
    getItem: (key) => entries.get(key) ?? null,
  };
  const { records, start } = readRecords(storage, today);
  assert.equal(start, yesterday);
  assert.equal(records[yesterday].prayers.Subuh, true);
  assert.equal(records[yesterday].quran.pages, '6');
  assert.equal(records[today].qada.Zohor, 2);
  assert.equal(prayerHistory(records, start, today).total, 3);
  entries.set(trackingKey, first);
  assert.equal(readRecords(storage, today).start, first);
  entries.set(trackingKey, today);
  assert.equal(readRecords(storage, today).start, today);
  assert.equal(readRecords(storage, today).records[yesterday].quran.pages, '6');
  entries.clear();
  assert.equal(readRecords(storage, today).start, today);
});

test('Payment counts must be non-negative whole numbers', () => {
  for (const n of [-3, '0', 1.8, 'none', Infinity, NaN]) assert.equal(qadaCount(n), 0);
  assert.equal(qadaCount('3'), 3);
});
