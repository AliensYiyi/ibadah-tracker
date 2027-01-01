import test from 'node:test';
import assert from 'node:assert/strict';
import { fardu, optionalReadings, readings } from '../src/guide/recitations.js';
import { prayerPillars } from '../src/guide/rukun.js';
import { sunatPrayers, twoRakaat } from '../src/guide/sunat.js';
import { jenazahGenders, jenazahRoles, jenazahSteps } from '../src/guide/jenazah.js';
import { musafirGuide, qasarPrayers, travelModes, travelPairs, travelTimes } from '../src/guide/musafir.js';
import { sources } from '../src/guide/sources.js';

const counts = { Subuh: 2, Zohor: 4, Asar: 4, Maghrib: 3, Isyak: 4 };
const times = Object.keys(counts);
const allEntries = [...times.flatMap(prayerPillars), ...optionalReadings, ...sunatPrayers];

test('Each fardu guide has 13 rukun, the five required readings and the right intention', () => {
  assert.deepEqual(Object.keys(fardu), times);
  assert.equal(new Set(times.map(name => fardu[name].intention)).size, 5);
  for (const name of times) {
    const list = prayerPillars(name);
    assert.equal(list.length, 13);
    assert.equal(new Set(list.map(entry => entry.id)).size, 13);
    assert.deepEqual(list.filter(entry => entry.type === 'Bacaan').map(entry => entry.id),
      ['takbir', 'fatihah', 'tahiyatAkhir', 'selawat', 'salam']);
    const byId = Object.fromEntries(list.map(entry => [entry.id, entry]));
    assert.equal(fardu[name].count, counts[name]);
    assert.equal(byId.niat.type, 'Hati');
    assert.equal(byId.niat.verses[0][0], fardu[name].intention);
    const countWord = { 2: 'dua', 3: 'tiga', 4: 'empat' }[counts[name]];
    assert.ok(byId.niat.verses[0][1].includes(name + ' ' + countWord + ' rakaat'));
    assert.equal(byId.fatihah.verses.length, 7);
    assert.deepEqual(byId.iktidal.links, name === 'Subuh' ? ['qunut'] : []);
    assert.deepEqual(byId.duduk.links, counts[name] > 2 ? ['tahiyatAwal'] : []);
  }
});

test('Every Arabic passage has a Malay meaning and related readings can be opened', () => {
  const ids = new Set(optionalReadings.map(entry => entry.id));
  assert.equal(ids.size, 10);
  for (const entry of allEntries) {
    for (const link of entry.links ?? []) assert.ok(ids.has(link), link);
    if (entry.steps || ['berdiri', 'dudukAkhir', 'tertib'].includes(entry.id)) continue;
    assert.ok(entry.verses?.length, entry.id);
    for (const [arabic, meaning] of entry.verses) {
      assert.match(arabic, /\p{Script=Arabic}/u);
      assert.match(meaning, /[A-Za-z]{2,}/);
    }
  }
});

test('Sunat guides include distinct Qabliyah and Ba‘diyah entries, rakaat and steps', () => {
  assert.deepEqual(sunatPrayers.map(p => p.title),
    ['Qabliyah', 'Ba‘diyah', 'Dhuha', 'Tahajud', 'Taubat', 'Hajat', 'Witir']);
  assert.ok(twoRakaat.length >= 4);
  for (const prayer of sunatPrayers) {
    assert.ok(prayer.count && prayer.steps.length >= 3);
    assert.ok(prayer.steps.some(step => typeof step === 'string' && /niat/i.test(step)));
  }
});

test('Tahiyat akhir continues straight from the shahadah through the entire selawat', () => {
  const { tahiyat, selawat } = readings;
  for (const name of times) {
    const { verses } = prayerPillars(name).find(entry => entry.id === 'tahiyatAkhir');
    assert.deepEqual(verses, [...tahiyat, ...selawat]);
    assert.match(verses[tahiyat.length - 1][0], /رَسُولُ اللَّهِ$/);
    assert.match(verses[tahiyat.length][0], /^اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ/);
    assert.ok(verses.some(([ar]) => ar.startsWith('اللَّهُمَّ بَارِكْ')));
    assert.match(verses.at(-1)[0], /إِنَّكَ حَمِيدٌ مَجِيدٌ$/);
  }
  const awal = optionalReadings.find(entry => entry.id === 'tahiyatAwal');
  assert.equal(awal.verses.length, tahiyat.length + 1);
});

test('Sunat intentions pair Arabic with Malay, including both Witir parts and Rawatib timings', () => {
  for (const prayer of sunatPrayers) {
    assert.ok(prayer.intentions.length);
    for (const [ar, ms] of prayer.intentions) {
      assert.match(ar, /^أُصَلِّي سُنَّةَ .+ لِلَّهِ تَعَالَى$/);
      assert.match(ms, /solat sunat .*rakaat.*kerana Allah Taala/);
    }
  }
  const witir = sunatPrayers.find(prayer => prayer.id === 'witir');
  assert.equal(witir.intentions.length, 2);
  assert.match(witir.intentions[0][0], /رَكْعَتَيْنِ/);
  assert.match(witir.intentions[1][0], /رَكْعَةً/);
  const before = sunatPrayers.find(prayer => prayer.id === 'qabliyah').intentions;
  const after = sunatPrayers.find(prayer => prayer.id === 'badiyah').intentions;
  assert.deepEqual(before.map(([, , time]) => time), times.map(name => 'Sebelum ' + name));
  assert.deepEqual(after.map(([, , time]) => time), ['Selepas Zohor', 'Selepas Maghrib', 'Selepas Isyak']);
  assert.match(before[2][3], /4 rakaat sebelum Asar/);
  for (const [ar, ms, time, tip] of [...before, ...after]) {
    assert.ok(tip.length > 0);
    assert.match(ar, time.startsWith('Sebelum') ? /قَبْلِيَّةً/ : /بَعْدِيَّةً/);
    const [position, name] = time.split(' ');
    assert.ok(ms.includes(position.toLowerCase() + ' solat fardu ' + name));
  }
});

test('Taubat and Hajat show the optional sujud prayer before giving salam', () => {
  for (const [id, source] of [['taubat', 'muslim483'], ['hajat', 'doaYunus']]) {
    const prayer = sunatPrayers.find(entry => entry.id === id);
    const index = prayer.steps.findIndex(step => step.verses);
    assert.ok(index > 0 && index < prayer.steps.length - 1);
    assert.match(prayer.steps[index + 1], /salam/);
    const doa = prayer.steps[index];
    assert.match(doa.text, /boleh/);
    assert.match(doa.verses[0][0], /\p{Script=Arabic}/u);
    assert.match(doa.verses[0][1], /[A-Za-z]+/);
    assert.ok(prayer.refs.includes('doaSujud') && prayer.refs.includes(source));
  }
});

test('Jenazah covers all four takbir and salam, including the correct role and pronouns', () => {
  for (const gender of jenazahGenders) {
    for (const role of jenazahRoles) {
      const steps = jenazahSteps(gender, role);
      assert.deepEqual(steps.map(step => step.id), ['jenazah1', 'jenazah2', 'jenazah3', 'jenazah4', 'jenazahSalam']);
      const sections = steps.flatMap(step => step.sections ?? []);
      assert.equal(sections.filter(section => section.id === 'takbir').length, 4);
      assert.deepEqual(steps[0].sections.at(-1).verses, readings.fatihah);
      assert.deepEqual(steps[1].sections.at(-1).verses, readings.selawat);
      assert.equal(steps[4].verses[0], readings.salam);
      const [ar, ms] = sections[0].verses[0];
      assert.match(ar, gender === 'Lelaki' ? /هَذَا الْمَيِّتِ/ : /هَذِهِ الْمَيِّتَةِ/);
      assert.ok(ms.includes(gender.toLowerCase()));
      if (role === 'Sendiri') assert.doesNotMatch(ar, /مَأْمُومًا|إِمَامًا/);
      else assert.ok(ar.includes(role === 'Makmum' ? 'مَأْمُومًا' : 'إِمَامًا'));
      for (const step of steps.slice(2, 4)) {
        assert.match(step.sections.at(-1).verses[0][0], gender === 'Lelaki' ? /لَهُ/ : /لَهَا/);
      }
      for (const section of sections) {
        for (const [arabic, meaning] of section.verses) {
          assert.match(arabic, /\p{Script=Arabic}/u);
          assert.match(meaning, /[A-Za-z]{2,}/);
        }
      }
    }
  }
});

test('Taqdim and takhir use the right time, pair, units and intention for jamak with or without qasar', () => {
  assert.deepEqual(travelPairs, [['Zohor', 'Asar'], ['Maghrib', 'Isyak']]);
  for (const [pair, names] of travelPairs.entries()) {
    for (const mode of ['Jamak & Qasar', 'Jamak sahaja']) {
      for (const timing of travelTimes) {
        const plan = musafirGuide({ mode, pair, timing });
        assert.equal(plan.time, names[timing === 'Taqdim' ? 0 : 1]);
        assert.deepEqual(plan.prayers.map(p => p.name), names);
        assert.ok(plan.reminder.includes(names[0]));
        for (const p of plan.prayers) {
          const expected = mode === 'Jamak sahaja' ? counts[p.name] : p.name === 'Maghrib' ? 3 : 2;
          assert.equal(p.count, expected);
          const [ar, ms] = p.intention;
          assert.equal(ar.includes('قَصْرًا'), expected === 2);
          assert.equal(ar.includes('إِلَيْهِ'), plan.time === p.name);
          assert.ok(ar.includes('مَجْمُوعًا'));
          assert.ok(ms.includes('waktu ' + plan.time));
          assert.ok(ms.includes(p.name));
        }
      }
    }
  }
});

test('Qasar alone limits the choices to four-rakaat prayers in their own time', () => {
  assert.deepEqual(qasarPrayers, ['Zohor', 'Asar', 'Isyak']);
  const mode = 'Qasar sahaja';
  for (const single of qasarPrayers) {
    const plan = musafirGuide({ mode, single });
    assert.equal(plan.prayers.length, 1);
    assert.equal(plan.time, single);
    assert.equal(plan.prayers[0].count, 2);
    assert.match(plan.prayers[0].intention[0], /قَصْرًا/);
    assert.doesNotMatch(plan.prayers[0].intention[0], /مَجْمُوعًا/);
  }
  for (const single of ['Subuh', 'Maghrib']) assert.throws(() => musafirGuide({ mode, single }), RangeError);
});

test('Every guide card has named HTTPS sources and no dangling reference', () => {
  const used = new Set();
  const travel = travelModes.flatMap(mode => musafirGuide({ mode, pair: 0, timing: 'Taqdim', single: 'Asar' }).items);
  for (const entry of [...allEntries, ...jenazahSteps('Perempuan', 'Imam'), ...travel]) {
    assert.ok(entry.refs.length > 0, entry.id);
    assert.equal(new Set(entry.refs).size, entry.refs.length);
    for (const id of entry.refs) {
      assert.ok(sources[id]?.title, id);
      assert.equal(new URL(sources[id].url).protocol, 'https:');
      used.add(id);
    }
  }
  assert.deepEqual(used, new Set(Object.keys(sources)));
});
