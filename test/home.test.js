import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { createDailyData } from '../src/lib/records.js';
import { prayerHistory, prayerNames } from '../src/lib/prayers.js';
import { quranHistory } from '../src/quran/progress.js';
import { readings } from '../src/doa/readings.js';
import { byCode } from '../src/times/zones.js';

// Use the app's JSX transforms without listening on a port or requesting GPS or network data.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
});
after(() => vite.close());
const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
const { default: DoaSection } = await vite.ssrLoadModule('/src/doa/DoaSection.jsx');
const { default: Home, HomeHeader } = await vite.ssrLoadModule('/src/home/Home.jsx');
const { RecordMonth } = await vite.ssrLoadModule('/src/home/RecordDatePicker.jsx');
const { PrayerTimeCard } = await vite.ssrLoadModule('/src/times/PrayerTimes.jsx');
const render = (component, props) => renderToStaticMarkup(createElement(component, props));
Object.defineProperty(globalThis, 'localStorage', {
  value: { length: 0, getItem: () => null }, configurable: true,
});

const today = '2027-01-02';
const yesterday = '2027-01-01';
function home(records, selectedDate = today) {
  const tracker = {
    selectedDate,
    daily: records[selectedDate] ?? createDailyData(),
    history: prayerHistory(records, yesterday, today),
    quranBook: quranHistory(records, today),
  };
  return render(Home, { tracker });
}

test('Home pairs the selected civil and Hijri dates even without a location or internet', () => {
  const page = home({});
  assert.match(page, /class="home-dates"[^>]*><time dateTime="2027-01-02">Sabtu, 2 Januari 2027<\/time><span class="home-hijri"[^>]*>23 Rejab 1448H/i);
  const previous = home({}, yesterday);
  assert.match(previous, /Jumaat, 1 Januari 2027/);
  assert.match(previous, /22 Rejab 1448H/);
  assert.doesNotMatch(previous, /23 Rejab 1448H/);
});

test('An estimated Hijri date is distinct from a date supplied by JAKIM', () => {
  const selectedDate = '2024-02-29';
  const previous = render(HomeHeader, { today, selectedDate });
  assert.match(previous, /Anggaran tarikh Hijrah/);
  assert.match(previous, /≈/);
  const precise = render(HomeHeader, { today, selectedDate, hijri: '1445-08-19' });
  assert.match(precise, /19 Syaaban 1445H/);
  assert.doesNotMatch(precise, /≈/);
});

test('First visit shows a single checklist, both location choices and the daily shortcuts', () => {
  const page = render(App);
  assert.match(page, /Assalamualaikum/);
  assert.match(page, /Guna lokasi/);
  assert.match(page, /Pilih kawasan/);
  assert.equal(page.match(/type="checkbox"/g).length, 5);
  assert.equal(page.match(/>0\/5</g).length, 1);
  assert.doesNotMatch(page, /Tidak solat|Tidak ditanda/);
  assert.match(page, /Wirid &amp; Doa/);
  assert.match(page, /Kaifiat Solat/);
  assert.equal(page.match(/>Doa Harian</g).length, 3);
  assert.doesNotMatch(page, /Puasa/);
  assert.equal(page.match(/class="home-activity"/g).length, 3);
  assert.match(page, /class="mobile-nav-item active" aria-current="page"/);
});

test('Utama starts with a date button and no native date field or active calendar', () => {
  for (const selectedDate of [today, yesterday]) {
    const header = render(HomeHeader, { selectedDate, today });
    assert.match(header, /<button[^>]+aria-label="Pilih tarikh rekod" aria-haspopup="dialog"/);
    assert.doesNotMatch(header, /type="date"|autoFocus|<dialog[^>]*\bopen\b|calendar-grid/i);
  }
});

test('The record picker marks the selected date and disallows future days and months', () => {
  const picker = render(RecordMonth, { selectedDate: yesterday, today });
  assert.match(picker, /aria-label="1 Januari 2027" aria-pressed="true"/);
  assert.match(picker, /aria-label="2 Januari 2027" aria-pressed="false" aria-current="date">/);
  assert.match(picker, /aria-label="3 Januari 2027"[^>]*disabled=""/);
  assert.match(picker, /aria-label="Bulan seterusnya" disabled=""/);
  assert.equal(picker.match(/class="calendar-day"/g).length, 31);
  const older = render(RecordMonth, { selectedDate: '2024-02-29', today });
  assert.match(older, /aria-label="29 Februari 2024" aria-pressed="true"/);
  assert.doesNotMatch(older, /disabled=""/);
});

test('The daily collection displays every reading once, with no date field or auto-open dialog', () => {
  const page = render(DoaSection);
  assert.match(page, /Doa Harian/);
  assert.match(page, /Wa Ja‘alnā/);
  assert.match(page, /Surah Yasin, ayat 9/);
  assert.match(page, /type="search"/);
  assert.doesNotMatch(page, /type="date"|<dialog|Puasa/);
  assert.equal(page.match(/class="doa-item"/g).length, readings.length - 1);
  assert.equal(page.match(/class="doa-feature"/g).length, 1);
  assert.doesNotMatch(page, /undefined|TODO/);
});

test('The fardu count, streak, total debt and daily qada use the same records as Solat', () => {
  const page = home({
    [today]: createDailyData({
      prayers: Object.fromEntries(prayerNames.map(name => [name, true])),
      qada: { Subuh: 1, Isyak: 1 },
    }),
  });
  assert.equal(page.match(/type="checkbox" checked=""/g).length, 5);
  assert.match(page, />5\/5</);
  assert.match(page, /Streak<\/span><strong>1 <small>hari/);
  assert.match(page, /Baki qada 3 waktu/);
  assert.match(page, /Qada hari ini, 2 waktu/);
});

test('Past records show their own checkboxes, prayer date, reading and dhikr totals', () => {
  const header = render(HomeHeader, { selectedDate: yesterday, today });
  assert.match(header, /Rekod harian/);
  assert.match(header, /Hari ini/);
  const page = home({
    [today]: createDailyData({ dhikr: { count: 25 } }),
    [yesterday]: createDailyData({ prayers: { Subuh: true }, dhikr: { count: 9 },
      quran: { pages: '3' }, fasting: { type: 'Puasa sunat', completed: true } }),
  }, yesterday);
  assert.match(page, /Solat 1 Jan/);
  assert.match(page, />1\/5</);
  assert.match(page, /3 muka surat/);
  assert.doesNotMatch(page, /Puasa|Belum direkodkan/);
  assert.match(page, /Doa Harian/);
  assert.match(page, /20 bacaan/);
  assert.match(page, /9 kali/);
  assert.doesNotMatch(page, /25 kali|Solat hari ini/);
});

test('An earlier date cannot record prayers or qada before tracking started', () => {
  const page = home({}, '2026-12-31');
  assert.doesNotMatch(page, /type="checkbox"/);
  assert.match(page, /Rekod solat bermula/);
  assert.match(page, /disabled="" aria-label="Qada /);
});

test('The Quran activity shows verses and the reading streak without counting the initial bookmark', () => {
  const page = home({ [today]: createDailyData({ quran: { entries: [
    { id: 1, kind: 'mark', position: 17 },
    { id: 2, kind: 'khatam', first: 18, last: 23, advance: 6 },
  ] } }) });
  assert.match(page, /Streak 1 hari/);
  assert.match(page, /6 ayat/);
});

const zone = byCode.get('JHR04');
const days = {
  [today]: ['06:00', '07:13', '13:15', '16:39', '19:14', '20:29'],
  '2027-01-03': ['06:00', '07:14', '13:16', '16:39', '19:15', '20:29'],
};
function times(time, current = { data: { days } }) {
  return render(PrayerTimeCard, { zone, current, clock: { date: today, time } });
}

test('The next prayer skips Syuruk and the schedule shows all six times with the MYT date', () => {
  const page = times('07:01');
  assert.match(page, /Zohor <time>13:15/);
  assert.match(page, /6 jam 14 min lagi/);
  assert.match(page, /Hari ini · 2 Jan MYT/);
  assert.equal(page.match(/<dt>/g).length, 6);
  assert.equal(page.match(/class="time-upcoming"/g).length, 1);
  assert.match(page, /class="time-upcoming"><dt>Zohor/);
});

test('After Isyak, tomorrow’s Subuh never highlights a time on today’s row', () => {
  const page = times('23:20');
  assert.match(page, /data-sky="malam"/);
  assert.match(page, /Subuh esok <time>06:00/);
  assert.doesNotMatch(page, /class="time-upcoming"/);
});

test('The illustrated sky follows the current interval independently of the next prayer', () => {
  const examples = [
    ['01:26', 'malam', 'Subuh'], ['06:00', 'fajar', 'Zohor'], ['07:13', 'pagi', 'Zohor'],
    ['13:15', 'tengah-hari', 'Asar'], ['16:39', 'petang', 'Maghrib'], ['19:14', 'senja', 'Isyak'],
  ];
  const scenes = new Set();
  for (const [time, phase, prayer] of examples) {
    const html = times(time);
    assert.ok(html.includes('data-sky="' + phase + '"'));
    assert.ok(html.includes(prayer + ' <time>'));
    const [svg] = html.match(/<svg class="time-art".*?<\/svg>/s);
    assert.match(svg, /aria-hidden="true"/);
    scenes.add(svg);
  }
  assert.equal(scenes.size, examples.length);
});

test('An unavailable schedule still allows changing zone and retrying', () => {
  const page = times('12:00', { failed: true });
  assert.match(page, /Cuba lagi/);
  assert.match(page, /Tukar kawasan/);
  assert.doesNotMatch(page, /class="time-list"/);
});

const { default: DhikrSection } = await vite.ssrLoadModule('/src/zikir/DhikrSection.jsx');
const { WiridContent } = await vite.ssrLoadModule('/src/wirid/Wirid.jsx');
const { newSession } = await import('../src/wirid/session.js');

test('Zikir, Wirid and Utama display the per-type and combined daily counts consistently', () => {
  const daily = createDailyData({ dhikr: { name: 'Istighfar', entries: [
    { name: 'Istighfar', manual: 10, wirid: 3, target: 50 },
    { name: 'Tasbih', manual: 0, wirid: 33 },
  ] } });
  const page = render(DhikrSection, { dhikr: daily.dhikr });
  assert.match(page, /Tambah satu Istighfar/);
  assert.match(page, /Ubah sasaran Istighfar, 50 kali/);
  assert.match(page, /Astaghfirullah/);
  assert.match(page, /aria-label="Bilangan dibaca"/);
  assert.match(page, /<b>10<\/b> sendiri/);
  assert.match(page, /<b>3<\/b> daripada wirid/);
  assert.match(page, /Jumlah <strong>46 kali/);
  assert.equal(page.match(/class="zk-option"/g).length, 10);
  const guide = render(WiridContent, { state: newSession(), dhikr: daily.dhikr, day: 'hari ini' });
  assert.match(guide, /Zikir hari ini · Istighfar <strong>13 kali/);
  const main = home({ [today]: daily });
  assert.match(main, /2 jenis zikir/);
  assert.match(main, /46 kali/);
});
