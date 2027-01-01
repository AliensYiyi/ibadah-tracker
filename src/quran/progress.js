import { addDays, validDate } from '../lib/prayers.js';
import { dailyChapters, verseTotal } from './chapters.js';

const validPosition = n => Number.isInteger(n) && n >= 0 && n <= verseTotal;

function emptyDay() {
  return { total: 0, advanced: 0, routine: {}, entries: [] };
}

export function dayReading(book, date) {
  return book.days[date] ?? emptyDay();
}

export function bookmark(book, position) {
  if (!validPosition(position) || position === book.position) return null;
  return { id: book.nextId, kind: 'mark', position };
}

// A daily reading can only advance the bookmark if it covers the very next
// verse. Reading a later surah never stores up credit for a future round.
export function advanceFor(position, first, last) {
  if (!validPosition(position) || !Number.isInteger(first) || first < 1 ||
      !validPosition(last) || first > position + 1 || last <= position) return 0;
  return last - position;
}

export function planReading(book, date, count, chapter = null, include = true) {
  if (!validDate(date) || date > book.today || !validPosition(book.position) ||
      !Number.isSafeInteger(count) || count < 1) return null;
  const surah = dailyChapters.find(s => s.number === chapter);
  if (chapter !== null && !surah) return null;
  const first = surah
    ? surah.first + (dayReading(book, date).routine[chapter] ?? 0)
    : book.position + 1;
  const last = first + count - 1;
  if (last > (surah?.last ?? verseTotal)) return null;
  const possible = advanceFor(book.position, first, last);
  const advance = (!surah || include) ? possible : 0;
  const entry = { id: book.nextId, kind: surah ? 'daily' : 'khatam', first, last, advance };
  return { entry, possible, advance };
}

function logOf(quran) {
  return Array.isArray(quran?.entries) ? quran.entries : [];
}

export function appendEntry(daily, entry) {
  if (!entry) return daily;
  const entries = logOf(daily.quran);
  if (entries.some(e => e?.id === entry.id)) return daily;
  return { ...daily, quran: { ...daily.quran, entries: [...entries, entry] } };
}

export function undoEntry(daily, book, date) {
  const entry = book.latest;
  if (!entry || entry.date !== date) return daily;
  const entries = logOf(daily.quran);
  if (entries.at(-1)?.id !== entry.id) return daily;
  return { ...daily, quran: { ...daily.quran, entries: entries.slice(0, -1) } };
}

function applyReading(entry, day, position) {
  const { first, last, kind, advance } = entry;
  if (!validPosition(position) || !validPosition(first) || first < 1 ||
      !validPosition(last) || last < first) return null;

  if (kind === 'khatam') {
    if (first !== position + 1 || advance !== last - position) return null;
  } else if (kind === 'daily') {
    const surah = dailyChapters.find(s => first >= s.first && last <= s.last);
    if (!surah || first !== surah.first + (day.routine[surah.number] ?? 0)) return null;
    if (advance !== 0 && advance !== advanceFor(position, first, last)) return null;
  } else return null;

  // Sequential readings from the beginning of a featured surah also count
  // towards its daily checklist, without recording those verses twice.
  for (const surah of dailyChapters) {
    const next = surah.first + (day.routine[surah.number] ?? 0);
    if (first <= next && next <= last) {
      day.routine[surah.number] = Math.min(last, surah.last) - surah.first + 1;
    }
  }
  day.total += last - first + 1;
  day.advanced += advance;
  day.entries.push(entry);
  return position + advance;
}

export function quranHistory(records, today) {
  const days = {};
  const active = new Set();
  const log = [];
  for (const [date, daily] of Object.entries(records)) {
    if (!validDate(date) || date > today) continue;
    const pages = Number(daily?.quran?.pages);
    if (Number.isFinite(pages) && pages > 0) active.add(date);
    for (const entry of logOf(daily?.quran)) {
      if (Number.isSafeInteger(entry?.id) && entry.id > 0) log.push({ ...entry, date });
    }
  }

  // The selected date attributes a reading to a day. The order of recording
  // determines the single current bookmark, including when backfilling a day.
  log.sort((a, b) => a.id - b.id);
  let position = null;
  let latest = null;
  for (const entry of log) {
    if (latest && entry.id <= latest.id) continue;
    if (entry.kind === 'mark') {
      if (!validPosition(entry.position)) continue;
      position = entry.position;
    } else {
      const day = days[entry.date] ?? emptyDay();
      const after = applyReading(entry, day, position);
      if (after === null) continue;
      days[entry.date] = day;
      active.add(entry.date);
      position = after;
    }
    latest = entry;
  }

  let streak = 0;
  let date = active.has(today) ? today : addDays(today, -1);
  while (active.has(date)) {
    streak++;
    date = addDays(date, -1);
  }
  return { today, days, active, position, latest, nextId: (log.at(-1)?.id ?? 0) + 1, streak };
}
