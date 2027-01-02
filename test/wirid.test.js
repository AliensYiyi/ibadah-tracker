import test from 'node:test';
import assert from 'node:assert/strict';
import { passages } from '../src/wirid/quran.js';
import { akuIslamUrl, pendek, panjang, sequences } from '../src/wirid/readings.js';
import { doa } from '../src/wirid/doa.js';
import { getReading, newSession, updateSession, wiridStep } from '../src/wirid/session.js';

const change = (state, type, value) => updateSession(state, { type, value });
const count = (state, line = 0, by = 1) => updateSession(state, { type: 'count', line, by });
const arabic = entry => entry.lines.map(line => line.ar).join(' ')
  .normalize('NFD').replace(/[\u064B-\u065F\u0670]/gu, '');

test('The short guide follows all five steps and uses the requested full istighfar three times', () => {
  assert.deepEqual(pendek.map(e => e.id), ['istighfar', 'salam', '2:255', 'zikir', 'tahlil']);
  assert.equal(pendek[0].lines[0].rumi,
    'Astagfirullahal-‘Adzīm, Allāzī Lā Ilāha Illā Huwal-Ḥayyul-Qayyūm, Wa Atubu Ilaih');
  assert.equal(pendek[0].lines[0].count, 3);
  assert.match(arabic(pendek[0]), /الحي القيوم واتوب اليه$/);
  assert.match(arabic(pendek[1]), /ومنك السلام تباركت/);
  assert.match(arabic(pendek[2]), /^الله لا اله الا هو الحي القيوم.*وهو العلي العظيم$/);
  assert.deepEqual(pendek[3].lines.map(l => [l.label, l.count]), [['Tasbih', 33], ['Tahmid', 33], ['Takbir', 33]]);
  assert.doesNotMatch(arabic(pendek[4]), /يحيي ويميت/);
  assert.match(arabic(pendek[4]), /وهو على كل شيء قدير$/);
});

test('The long guide follows all 26 readings, including the partial verse, repeated Fatihah and prefaces', () => {
  assert.deepEqual(panjang.map(e => e.id), [
    'istighfar', 'tauhid', 'perlindungan', 'salam', 'taawuz', '1', '2:163', '2:255',
    '2:284', '2:285', '2:286', '3:18', '3:19', '3:26', '3:27', '112', '113', '114',
    'fatihah-ulang', 'mula-tasbih', 'tasbih', 'mula-tahmid', 'tahmid', 'mula-takbir', 'takbir', 'penutup',
  ]);
  assert.equal(panjang[0], pendek[0]);
  assert.equal(panjang[7], pendek[2]);
  assert.equal(panjang[5].lines, panjang[18].lines);
  assert.equal(panjang[5].lines.length, 7);
  assert.ok(panjang[19].imam);
  assert.match(panjang[12].title, /Awal/);
  assert.equal(arabic(panjang[12]), 'ان الدين عند الله الاسلام');
  assert.match(arabic(panjang[1]), /يحيي ويميت/);
  assert.equal(panjang[1].lines[0].count, 3);
  assert.deepEqual(panjang[2].targets, [3, 7]);
  assert.deepEqual(panjang.flatMap(entry => entry.lines.filter(l => l.count === 33)), pendek[3].lines);
  assert.match(arabic(panjang.at(-1)), /استغفر الله العظيم$/);
});

test('Every passage has Arabic, Romanisation and Malay meaning, including the imam variant', () => {
  for (const entry of [...pendek, ...panjang, doa]) {
    assert.ok(entry.title && entry.lines.length);
    if (entry.ref) assert.equal(entry.lines, passages[entry.ref]);
    for (const line of [entry.imam, ...entry.lines].filter(Boolean)) {
      assert.match(line.ar, /\p{Script=Arabic}/u);
      assert.doesNotMatch(line.ar, /[A-Za-z]/);
      assert.match(line.rumi, /[a-z]/i);
      assert.ok(line.ms.trim().length > 5);
      assert.doesNotMatch(line.rumi + line.ms, /undefined|TODO|\.\.\./);
    }
  }
});

test('The short and long paths open the very same AkuIslam prayer, and go back to their own last step', () => {
  assert.equal(akuIslamUrl, 'https://akuislam.com/blog/ibadah/wirid-doa-selepas-solat/');
  assert.equal(doa.lines.length, 9);
  assert.match(arabic(doa), /تقبل منا صلاتنا ودعاءنا/);
  assert.match(arabic(doa), /وقنا عذاب النار/);
  assert.match(arabic(doa), /والحمد لله رب العالمين$/);
  for (const [mode, steps] of Object.entries(sequences)) {
    let state = change(newSession(), 'select', mode);
    for (const step of steps) {
      assert.equal(getReading(state).entry, step);
      state = change(state, 'next');
    }
    assert.equal(getReading(state).entry, doa);
    assert.equal(change(state, 'next'), state);
    assert.equal(getReading(change(state, 'back')).entry, steps.at(-1));
  }
});

test('Switching modes keeps the position and counters separate. A new round clears only the active mode', () => {
  let s = count(newSession());
  s = change(s, 'select', 'panjang');
  assert.deepEqual(getReading(s).counts, {});
  s = count(count(s));
  s = change(s, 'jump', 22);
  s = count(s);
  assert.equal(getReading(s).counts.Tahmid, 1);
  s = change(s, 'select', 'doa');
  assert.equal(getReading(s).entry, doa);
  s = change(s, 'select', 'pendek');
  assert.equal(getReading(s).counts.Istighfar, 1);
  assert.equal(getReading(s).index, 0);
  s = change(s, 'restart');
  assert.deepEqual(getReading(s).counts, {});
  s = change(s, 'select', 'panjang');
  assert.deepEqual(getReading(s).counts, { Istighfar: 2, Tahmid: 1 });
  assert.equal(getReading(s).index, 22);
});

test('Count controls enforce the selected limit, including the three independent sets of 33', () => {
  let s = newSession();
  for (let i = 0; i < 9; i++) s = count(s);
  assert.equal(getReading(s).counts.Istighfar, 3);
  s = change(s, 'jump', 3);
  for (let i = 0; i < 35; i++) s = count(s, 0);
  s = count(s, 1);
  s = count(s, 2, -1);
  assert.deepEqual(getReading(s).counts, { Istighfar: 3, Tasbih: 33, Tahmid: 1, Takbir: 0 });
  s = count(s, 0, -1);
  assert.equal(getReading(s).counts.Tasbih, 32);
  s = change(change(s, 'select', 'panjang'), 'jump', 2);
  s = change(s, 'target', 7);
  for (let i = 0; i < 9; i++) s = count(s);
  assert.equal(getReading(s).counts['Doa perlindungan'], 7);
  s = change(s, 'target', 3);
  assert.equal(getReading(s).counts['Doa perlindungan'], 3);
  assert.equal(change(s, 'target', 99), s);
});

test('Jumping cannot leave the current sequence or change the guide while in the shared prayer', () => {
  const s = newSession();
  for (const index of [-1, 5, 400, NaN, 0.1]) assert.equal(change(s, 'jump', index), s);
  assert.equal(getReading(change(s, 'back')).index, 0);
  const end = change(s, 'select', 'doa');
  assert.equal(change(end, 'jump', 2), end);
  assert.equal(count(end), end);
  assert.equal(getReading(change(end, 'back')).entry, pendek[0]);
});

test('The reader visits all three sets of 33 in both directions without recording a tap', () => {
  let s = change(newSession(), 'jump', 2);
  const move = type => {
    const { next, change } = wiridStep(s, { type, byPart: true });
    assert.equal(change, undefined);
    s = next;
    const { index, part } = getReading(s);
    return [index, part];
  };
  assert.deepEqual(move('next'), [3, 0]);
  assert.deepEqual(move('next'), [3, 1]);
  assert.deepEqual(move('next'), [3, 2]);
  assert.deepEqual(move('next'), [4, 0]);
  assert.deepEqual(move('back'), [3, 2]);
  assert.deepEqual(move('back'), [3, 1]);
  assert.deepEqual(move('back'), [3, 0]);
  assert.deepEqual(move('back'), [2, 0]);
  assert.deepEqual(getReading(s).counts, {});
});

test('Selecting a short wirid part keeps its counter and position across guides and doa', () => {
  const start = newSession();
  assert.equal(change(start, 'part', 2), start);
  let s = change(start, 'jump', 3);
  for (const invalid of [-1, 0.5, 3, '1']) assert.equal(change(s, 'part', invalid), s);
  s = change(count(s), 'part', 1);
  const tap = wiridStep(s, { type: 'count', line: getReading(s).part, by: 1 });
  assert.deepEqual(tap.change, { type: 'wirid', name: 'Tahmid', by: 1 });
  s = change(tap.next, 'select', 'doa');
  assert.equal(change(s, 'part', 0), s);
  s = change(s, 'select', 'panjang');
  assert.equal(getReading(s).part, 0);
  s = change(s, 'select', 'pendek');
  assert.equal(getReading(s).part, 1);
  assert.deepEqual(getReading(s).counts, { Tasbih: 1, Tahmid: 1 });
  assert.equal(getReading(change(s, 'jump', 4)).part, 0);
  assert.equal(getReading(change(s, 'restart')).part, 0);
});
