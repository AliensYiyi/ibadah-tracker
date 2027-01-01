import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { byCode, findZones, zones } from '../src/times/zones.js';
import { malaysiaClock, nextPrayer, parseJakim, parseMirror, validTimes, jakimUrl, skyAt } from '../src/times/schedule.js';
import { scheduleService } from '../src/times/service.js';
import { locateZone, matchDistrict } from '../src/times/location.js';
import { hijriDate, yearAnchors } from '../src/times/hijri.js';

const date = '2027-01-01';
const code = 'JHR04';
const today = ['05:59', '07:13', '13:15', '16:38', '19:14', '20:28'];
const tomorrow = ['06:00', '07:13', '13:15', '16:39', '19:14', '20:29'];
const days = { [date]: today, '2027-01-02': tomorrow };
const raw = {
  date: '01-Jan-2027', fajr: '05:59:00', syuruk: '07:13:00', dhuhr: '13:15:00',
  asr: '16:38:00', maghrib: '19:14:00', isha: '20:28:00',
};
const official = { zone: code, status: 'OK!', prayerTime: [raw] };
const epoch = value => Date.parse(date + 'T' + value + '+08:00') / 1000;
const mirror = {
  zone: code, year: 2027, month: 'JAN', prayers: [{
    day: 1, fajr: epoch(raw.fajr), syuruk: epoch(raw.syuruk), dhuhr: epoch(raw.dhuhr),
    asr: epoch(raw.asr), maghrib: epoch(raw.maghrib), isha: epoch(raw.isha),
  }],
};
const offline = async () => { throw new Error('offline'); };

test('The Malaysian calendar handles month, Hijri year and Gregorian year boundaries', () => {
  for (const [day, label] of Object.entries({
    '2026-02-19': '1 Ramadan 1447H', '2026-12-31': '21 Rejab 1448H',
    '2027-01-01': '22 Rejab 1448H', '2027-01-09': '30 Rejab 1448H',
    '2027-01-10': '1 Syaaban 1448H', '2027-02-08': '1 Ramadan 1448H',
    '2027-06-05': '29 Zulhijah 1448H', '2027-06-06': '1 Muharam 1449H',
    '2027-12-31': '3 Syaaban 1449H',
  })) {
    assert.deepEqual(hijriDate(day), { label, estimated: false });
  }
  assert.equal(hijriDate('2027-02-29'), null);
  assert.equal(hijriDate(date, '1448-99-78').label, '22 Rejab 1448H');
});

test('One e-Solat response supplies prayer times and a cacheable calendar indexed by civil date', async () => {
  const prayerTime = [
    { ...raw, hijri: '1448-07-22' },
    { ...raw, date: '02-Jan-2027', hijri: '1448-07-23' },
    { ...raw, date: '03-Jan-2027', hijri: '1448-07-32' },
    { ...raw, date: '10-Jan-2027', hijri: '1448-08-01' },
  ];
  let cache;
  let calls = 0;
  const load = scheduleService({
    getJSON: async () => { calls++; return { ...official, prayerTime }; },
    read: () => cache, write: item => { cache = item; },
  });
  const result = await load(code, date);
  assert.deepEqual(result.days['2027-01-03'], today);
  assert.equal(result.hijri['2027-01-03'], undefined);
  assert.deepEqual(yearAnchors(result.hijri), { [date]: '1448-07-22', '2027-01-10': '1448-08-01' });
  assert.equal((await load(code, '2027-01-02')).hijri['2027-01-02'], '1448-07-23');
  assert.equal(calls, 1);
});

test('The sky changes at the exact MYT minute of each timetable entry', () => {
  const skies = ['malam', 'fajar', 'pagi', 'tengah-hari', 'petang', 'senja', 'malam'];
  for (const [index, time] of today.entries()) {
    const before = malaysiaClock(epoch(time) * 1000 - 1);
    assert.equal(skyAt(before.time, today), skies[index]);
    assert.equal(skyAt(time, today), skies[index + 1]);
  }
  assert.equal(skyAt('23:59', today), 'malam');
  assert.equal(skyAt('00:00', tomorrow), 'malam');
});

test('The same clock minute can have a different sky when the zone or day changes', () => {
  const earlierZone = ['05:00', '06:15', '12:10', '15:32', '18:09', '19:21'];
  assert.equal(skyAt('18:35', earlierZone), 'senja');
  assert.equal(skyAt('18:35', today), 'petang');
  assert.equal(skyAt('05:59', today), 'fajar');
  assert.equal(skyAt('05:59', tomorrow), 'malam');
});

test('Before zone selection, only the artwork uses a basic daytime or nighttime fallback', () => {
  assert.equal(skyAt('06:59'), 'malam');
  assert.equal(skyAt('07:00'), 'pagi');
  assert.equal(skyAt('18:59', []), 'pagi');
  assert.equal(skyAt('19:00', ['invalid']), 'malam');
});

test('The 69 zones have distinct codes, useful area names and state filters', () => {
  assert.equal(zones.length, 69);
  assert.equal(byCode.size, zones.length);
  for (const [query, expected] of [
    [' TANGKAK ', 'JHR04'], ['jhr04', 'JHR04'], ['Jasin', 'MLK01'],
    ['putrajaya', 'WLY01'], ['Petaling', 'SGR03'], ['Kuching', 'SWK12'],
  ]) assert.equal(findZones(query)[0].code, expected);
  assert.equal(findZones('', 'SGR').length, 9);
  assert.equal(findZones('', 'SWK').length, 12);
  assert.equal(findZones('Tangkak', 'MLK').length, 0);
  assert.throws(() => jakimUrl('XYZ01'));
});

test('Malaysia date changes at 16:00 UTC and a new year never reuses the previous day', () => {
  assert.deepEqual(malaysiaClock(Date.parse('2026-12-31T15:59:59Z')), { date: '2026-12-31', time: '23:59' });
  assert.deepEqual(malaysiaClock(Date.parse('2026-12-31T16:00:00Z')), { date, time: '00:00' });
});

test('JAKIM entries use the source date, support Malay and English months and reject malformed times', () => {
  assert.deepEqual(parseJakim(official, code), { [date]: today });
  const months = 'Jan Feb Mac Apr Mei Jun Jul Ogos Sep Okt Nov Dis'.split(' ');
  const prayerTime = months.map(m => ({ ...raw, date: '01-' + m + '-2027' }));
  const year = parseJakim({ ...official, prayerTime }, code);
  assert.equal(Object.keys(year).length, 12);
  assert.deepEqual(year['2027-08-01'], today);
  for (const row of [{ date: '31-Apr-2027' }, { date: '01-XXX-2027' }, { fajr: '24:00' },
    { syuruk: '05:59:00' }, { isha: 'not a time' }, { asr: undefined }]) {
    assert.deepEqual(parseJakim({ ...official, prayerTime: [{ ...raw, ...row }] }, code), {});
  }
  assert.throws(() => parseJakim(official, 'MLK01'));
  assert.throws(() => parseJakim({ ...official, status: 'ERROR' }, code));
  assert.deepEqual(parseJakim({ ...official, prayerTime: [{ ...raw, date: '01-Aug-2027' }] }, code)['2027-08-01'], today);
});

test('Syuruk is a reference time, never the next fardu prayer', () => {
  assert.deepEqual(nextPrayer(days, { date, time: '05:58' }), { index: 0, name: 'Subuh', time: '05:59', minutes: 1 });
  for (const time of ['05:59', '07:12', '07:13']) assert.equal(nextPrayer(days, { date, time }).name, 'Zohor');
  assert.equal(nextPrayer(days, { date, time: '19:14' }).name, 'Isyak');
});

test('After Isyak use tomorrow’s Subuh only if its actual time is available', () => {
  assert.deepEqual(nextPrayer(days, { date, time: '20:28' }),
    { index: -1, name: 'Subuh esok', time: '06:00', minutes: 572 });
  assert.equal(nextPrayer(days, { date: '2027-01-02', time: '23:59' }), null);
  assert.equal(nextPrayer(days, { date: '2027-01-03', time: '04:00' }), null);
  assert.equal(nextPrayer({ [date]: today, '2027-01-02': ['fake'] }, { date, time: '23:59' }), null);
});

test('Bundled schedules have a complete year of valid times under the correct zone', async () => {
  const path = new URL('../src/times/takwim/', import.meta.url);
  const names = await readdir(path);
  assert.ok(names.includes('JHR04.json'));
  for (const name of names) {
    const copy = JSON.parse(await readFile(new URL(name, path), 'utf8'));
    assert.ok(byCode.has(copy.code));
    assert.equal(name, copy.code + '.json');
    const year = Number(Object.keys(copy.days)[0].slice(0, 4));
    for (let i = Date.UTC(year, 0); i < Date.UTC(year + 1, 0); i += 86400000) {
      const day = new Date(i).toISOString().slice(0, 10);
      assert.ok(validTimes(copy.days[day]), name + ' ' + day);
    }
    if (copy.code === code && year === 2027) assert.deepEqual(copy.days[date], today);
  }
});

test('Resolve Unix seconds in Malaysia and reject a mixed date or wrong zone', () => {
  assert.deepEqual(parseMirror(mirror, code), { [date]: today });
  assert.throws(() => parseMirror(mirror, 'WLY01'));
  assert.deepEqual(parseMirror({ ...mirror, prayers: [{ ...mirror.prayers[0], isha: epoch(raw.isha) + 86400 }] }, code), {});
});

test('Only the zone is sent to JAKIM. Duplicate requests share work and the saved data lasts 24 hours', async () => {
  let saved, requests = 0, ms = 100000;
  const load = scheduleService({ getJSON: async url => {
    requests++;
    assert.equal(url, 'https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&zone=JHR04&period=year');
    return official;
  }, now: () => ms, read: () => saved, write: data => { saved = data; } });
  const [one, two] = await Promise.all([load(code, date), load(code, date)]);
  assert.deepEqual(one, two);
  assert.equal(one.source, 'jakim');
  ms += 86399999;
  assert.equal((await load(code, date)).cached, true);
  assert.equal(requests, 1);
  ms++;
  await load(code, date);
  assert.equal(requests, 2);
});

test('A wrong zone or old date is never shown when offline', async () => {
  const load = scheduleService({
    getJSON: offline, local: async () => ({ code, days }), read: () => ({ code, days, savedAt: Date.now() }),
  });
  await assert.rejects(load('WLY01', date));
  await assert.rejects(load(code, '2028-01-01'));
  await assert.rejects(load('???', date));
  const copy = scheduleService({ getJSON: offline, local: async () => ({ code, days }), read: () => null });
  assert.equal((await copy(code, date)).source, 'jakim');
  assert.equal((await copy(code, date)).cached, true);
});

test('Fallback uses a validated monthly response and identifies the intermediary', async () => {
  const seen = [];
  const load = scheduleService({
    getJSON: async url => { seen.push(url); return seen.length === 1 ? { ...official, zone: 'JHR01' } : mirror; },
    read: () => null, write: () => {}, local: async () => null,
  });
  const value = await load(code, date);
  assert.equal(value.source, 'mirror');
  assert.deepEqual(value.days[date], today);
  assert.equal(seen[1], 'https://api.waktusolat.app/v2/solat/JHR04?year=2027&month=1');
});

const boundary = [[102, 2], [103, 2], [103, 3], [102, 3], [102, 2]];
const hole = [[102.1, 2.1], [102.3, 2.1], [102.3, 2.3], [102.1, 2.3], [102.1, 2.1]];
const polygon = { type: 'Polygon', coordinates: [boundary, hole] };
const district = { name: 'Tangkak', jakim_code: code, state: 'JHR' };
const map = (properties = district, geometry = polygon) => ({ features: [{ geometry, properties }] });
const coords = { longitude: 102.55, latitude: 2.45 };

test('Local matching respects longitude first, islands, exclusions and out-of-bounds points', () => {
  assert.deepEqual(matchDistrict(coords, map()), { code, district: 'Tangkak' });
  assert.equal(matchDistrict({ latitude: 2.2, longitude: 102.2 }, map()), null);
  assert.equal(matchDistrict({ latitude: 50, longitude: 99 }, map()), null);
  assert.equal(matchDistrict(coords, map({ ...district, jakim_code: 'UNKNOWN' })), null);
  assert.equal(matchDistrict(coords, map(district, { type: 'MultiPolygon', coordinates: [[hole], [boundary]] })).code, code);
});

test('2027 Selangor and Sarawak district names supersede old zone numbers', () => {
  for (const [name, legacy, revised] of [
    ['Ulu Langat', 'SGR01', 'SGR04'], ['Klang', 'SGR03', 'SGR08'],
    ['Kuching', 'SWK08', 'SWK12'], ['Miri', 'SWK02', 'SWK05'],
  ]) assert.equal(matchDistrict(coords, map({ name, state: legacy.slice(0, 3), jakim_code: legacy })).code, revised);
});

test('GPS is used on device, only the district and zone are returned', async () => {
  const geolocation = { getCurrentPosition: ok => ok({ coords }) };
  const result = await locateZone(geolocation, true, async (...args) => {
    assert.deepEqual(args, []);
    return map();
  });
  assert.deepEqual(result, { code, district: 'Tangkak' });
});

test('GPS denied, timeout, HTTP, unsupported devices and unknown districts allow manual fallback', async () => {
  const denied = { getCurrentPosition: (_, fail) => fail({ code: 1 }) };
  await assert.rejects(locateZone(denied, true, offline), /tidak dibenarkan/);
  await assert.rejects(locateZone(denied, false, offline), /HTTPS/);
  await assert.rejects(locateZone(null, true, offline), /peranti/);
  await assert.rejects(locateZone({ getCurrentPosition: (_, fail) => fail({ code: 3 }) }, true, offline), /Cuba lagi/);
  await assert.rejects(locateZone({ getCurrentPosition: ok => ok({ coords }) }, true, async () => ({ features: [] })), /manual/);
});
