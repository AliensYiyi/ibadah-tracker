import test from 'node:test';
import assert from 'node:assert/strict';
import { createDailyData, readRecords, recordPrefix } from '../src/lib/records.js';
import { chapters, dailyChapters, readerUrl, verseAt, verseNumber, verseTotal, verseLabel, rangeLabel } from '../src/quran/chapters.js';
import { appendEntry, bookmark, dayReading, planReading, quranHistory, undoEntry } from '../src/quran/progress.js';

const today = '2027-01-01';
const yesterday = '2026-12-31';
const twoDaysAgo = '2026-12-30';
const nextDay = '2027-01-02';
const yasin = chapters[35];

function fixture(initial = {}) {
  const records = structuredClone(initial);
  const book = (day = today) => quranHistory(records, day);
  function save(entry, date) {
    assert.ok(entry);
    records[date] = appendEntry(records[date] ?? createDailyData(), entry);
    return book();
  }
  function mark(value, date = today) {
    return save(bookmark(book(), value), date);
  }
  function read(count, chapter = null, date = today, include = true) {
    return save(planReading(book(), date, count, chapter, include)?.entry, date);
  }
  function undo(date = today) {
    records[date] = undoEntry(records[date], book(), date);
    return book();
  }
  return { records, book, mark, read, undo };
}

test('All 114 surahs and 6236 verse numbers round trip with no gaps', () => {
  assert.equal(chapters.length, 114);
  assert.equal(verseTotal, 6236);
  let number = 0;
  for (const s of chapters) {
    for (let i = 1; i <= s.count; i++) {
      assert.equal(verseNumber(s.number, i), ++number);
      const out = verseAt(number);
      assert.equal(out.surah, s);
      assert.equal(out.ayah, i);
    }
    assert.equal(verseNumber(s.number, s.count + 1), null);
    assert.equal(verseNumber(s.number, 0), null);
    assert.equal(verseNumber(s.number, 1.2), null);
  }
  assert.deepEqual(dailyChapters.map(s => [s.number, s.count]), [[36, 83], [67, 30], [56, 96], [18, 110]]);
  assert.equal(verseNumber(115, 1), null);
  assert.equal(verseNumber(0, 1), null);
  assert.equal(readerUrl(6237), null);
});

test('Setting or correcting the last completed ayah never creates an active day', () => {
  const f = fixture();
  assert.equal(f.book().position, null);
  assert.equal(planReading(f.book(), today, 5), null);
  const mark = f.mark(verseNumber(2, 255));
  assert.equal(readerUrl(mark.position), 'https://quran.com/ms/2/255');
  assert.equal(readerUrl(mark.position + 1), 'https://quran.com/ms/2/256');
  assert.equal(dayReading(mark, today).total, 0);
  assert.equal(mark.streak, 0);
  assert.equal(f.mark(verseNumber(3, 1)).streak, 0);
  assert.equal(f.undo().position, mark.position);
  assert.equal(f.undo().position, null);
  assert.equal(readerUrl(f.mark(0).position + 1), 'https://quran.com/ms/1/1');
});

test('Multiple sessions in a day add up and automatically cross a surah boundary', () => {
  const f = fixture();
  f.mark(6);
  const first = f.read(3);
  assert.equal(verseLabel(first.position), 'Al-Baqarah 2');
  assert.equal(rangeLabel(7, first.position), 'Al-Fatihah 7 → Al-Baqarah 2');
  const second = f.read(5);
  assert.equal(second.streak, 1);
  assert.equal(dayReading(second, today).total, 8);
  assert.equal(verseLabel(second.position + 1), 'Al-Baqarah 8');
  assert.equal(verseLabel(f.undo().position), 'Al-Baqarah 2');
  assert.equal(f.undo().streak, 0);
});

test('Yasin before its turn counts for the day only, even when khatam reaches it later', () => {
  const f = fixture();
  const prior = f.mark(verseNumber(2, 255));
  const read = f.read(83, 36);
  assert.equal(read.position, prior.position);
  assert.equal(read.streak, 1);
  assert.equal(dayReading(read, today).total, 83);
  assert.equal(dayReading(read, today).advanced, 0);
  assert.equal(dayReading(read, today).routine[36], 83);
  assert.equal(planReading(read, today, 1, 36), null);
  const later = f.read(yasin.first - 1 - prior.position);
  assert.equal(verseLabel(later.position + 1), 'Yasin 1');
  assert.equal(f.read(1).position, yasin.first);
});

test('A matching daily surah advances the bookmark only through its contiguous unread part', () => {
  for (const s of dailyChapters) {
    const f = fixture();
    f.mark(s.first - 1);
    const done = f.read(s.count, s.number);
    assert.equal(done.position, s.last);
    assert.equal(dayReading(done, today).advanced, s.count);
    assert.equal(dayReading(done, today).total, s.count);
  }
  const f = fixture();
  f.mark(verseNumber(36, 10));
  const partial = f.read(7, 36);
  assert.equal(partial.position, verseNumber(36, 10));
  const rest = f.read(76, 36);
  assert.equal(rest.position, yasin.last);
  assert.equal(dayReading(rest, today).total, 83);
  assert.equal(dayReading(rest, today).advanced, 73);
  assert.equal(verseLabel(rest.position + 1), 'As-Saffat 1');
  assert.equal(f.undo().position, verseNumber(36, 10));
});

test('The reader can decline sharing with khatam and cannot jump ahead after a gap', () => {
  const f = fixture();
  const prior = f.mark(yasin.first - 1);
  const plan = planReading(prior, today, 5, 36, false);
  assert.equal(plan.possible, 5);
  assert.equal(plan.advance, 0);
  assert.equal(f.read(5, 36, today, false).position, prior.position);
  const later = f.read(78, 36);
  assert.equal(later.position, prior.position);
  assert.equal(dayReading(later, today).advanced, 0);
  assert.equal(dayReading(later, today).total, 83);
});

test('Reading sequentially can complete the daily checklist without counting those verses twice', () => {
  const f = fixture();
  f.mark(yasin.first - 3);
  const first = f.read(12);
  assert.equal(dayReading(first, today).routine[36], 10);
  assert.equal(planReading(first, today, 73, 36).entry.first, verseNumber(36, 11));
  const done = f.read(73, 36);
  assert.equal(done.position, yasin.last);
  assert.equal(dayReading(done, today).total, 85);
  assert.equal(dayReading(done, today).advanced, 85);
  assert.equal(dayReading(done, nextDay).total, 0);
  assert.equal(planReading(f.book(nextDay), nextDay, 1, 36).entry.first, yasin.first);
});

test('Streak counts reading dates, carries yesterday until midnight and resets after a gap', () => {
  const f = fixture();
  f.mark(0, twoDaysAgo);
  f.read(2, null, twoDaysAgo);
  f.read(1, 67, yesterday);
  assert.equal(f.book().streak, 2);
  assert.equal(f.book(nextDay).streak, 0);
  assert.equal(f.read(1, 18).streak, 3);
  assert.equal(f.read(1, 36).streak, 3);
  assert.equal(f.undo().streak, 3);
  assert.equal(f.undo().streak, 2);
});

test('Recording yesterday attributes verses to yesterday without rolling the latest bookmark back', () => {
  const f = fixture();
  f.mark(0);
  f.read(3);
  const updated = f.read(5, null, yesterday);
  assert.equal(updated.position, 8);
  assert.equal(updated.streak, 2);
  assert.equal(dayReading(updated, yesterday).total, 5);
  assert.equal(dayReading(updated, today).total, 3);
  assert.equal(f.undo(today).position, 8);
  assert.equal(f.undo(yesterday).position, 3);
});

test('A khatam cannot run past An-Nas. Restart preserves activity and daily readings', () => {
  const f = fixture();
  const before = f.mark(6235);
  assert.equal(readerUrl(before.position + 1), 'https://quran.com/ms/114/6');
  assert.equal(planReading(before, today, 2), null);
  const done = f.read(1);
  assert.equal(done.position, verseTotal);
  assert.equal(planReading(done, today, 1), null);
  assert.equal(f.read(30, 67).position, verseTotal);
  const restart = f.mark(0);
  assert.equal(dayReading(restart, today).total, 31);
  assert.equal(restart.streak, 1);
  assert.equal(f.undo().position, verseTotal);
});

test('Invalid counts, malformed entries, future dates and repeated saves are rejected', () => {
  const f = fixture({ [today]: { quran: { entries: [null, { id: 4, kind: 'mark', position: -1 }] } } });
  assert.equal(f.book().position, null);
  const state = f.mark(0);
  for (const n of [-1, 0, 0.1, '5', 6237, Infinity, NaN]) assert.equal(planReading(state, today, n), null);
  for (const n of [-1, 6237, NaN]) assert.equal(bookmark(state, n), null);
  assert.equal(planReading(state, nextDay, 1), null);
  assert.equal(planReading(state, today, 1, 99), null);
  assert.equal(planReading(state, today, 31, 67), null);
  const entry = planReading(state, today, 2).entry;
  const saved = appendEntry(f.records[today], entry);
  assert.equal(appendEntry(saved, entry), saved);
});

test('A local storage round trip keeps legacy pages, notes, other ibadah data and the new bookmark', () => {
  const y = createDailyData({ quran: { pages: '4', note: 'lama', surah: 'Yasin' } });
  const t = createDailyData({ prayers: { Subuh: true }, qada: { Asar: 2 }, dhikr: { count: 33 },
    quran: { note: 'catatan' } });
  const f = fixture({ [yesterday]: y, [today]: t });
  assert.equal(f.book().position, null);
  assert.equal(f.book().streak, 1);
  f.mark(6);
  f.read(3);
  f.read(30, 67);
  const storage = new Map(Object.entries(f.records).map(([d, value]) => [recordPrefix + d, JSON.stringify(value)]));
  const { records } = readRecords({ length: storage.size, key: i => [...storage.keys()][i], getItem: k => storage.get(k) }, today);
  const book = quranHistory(records, today);
  assert.equal(book.position, 9);
  assert.equal(book.streak, 2);
  assert.equal(dayReading(book, today).total, 33);
  assert.deepEqual(records[yesterday].quran, y.quran);
  assert.equal(records[today].quran.note, 'catatan');
  assert.equal(records[today].prayers.Subuh, true);
  assert.equal(records[today].qada.Asar, 2);
  assert.equal(records[today].dhikr.count, 33);
});
