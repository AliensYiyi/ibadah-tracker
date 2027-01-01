export const prayerNames = ['Subuh', 'Zohor', 'Asar', 'Maghrib', 'Isyak'];

export function localToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

// Treat a local calendar date as a day number, independent of daylight saving.
const dayMs = 86400000;
const dayNumber = (date) => Date.parse(date + 'T00:00:00Z') / dayMs;
const dateAt = (day) => new Date(day * dayMs).toISOString().slice(0, 10);

export function validDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= '0001-01-01' &&
    Number.isFinite(dayNumber(date)) && dateAt(dayNumber(date)) === date;
}

export function addDays(date, days) {
  return dateAt(dayNumber(date) + days);
}

export function monthStart(date, offset = 0) {
  const first = new Date(date.slice(0, 7) + '-01T00:00:00Z');
  first.setUTCMonth(first.getUTCMonth() + offset);
  return first.toISOString().slice(0, 10);
}

export function calendarDays(date, expanded) {
  const first = expanded ? monthStart(date) : date;
  const offset = (new Date(first).getUTCDay() + 6) % 7;
  const length = expanded
    ? Math.ceil((offset + dayNumber(monthStart(date, 1)) - dayNumber(first)) / 7) * 7
    : 7;
  return Array.from({ length }, (_, index) => addDays(first, index - offset));
}

export function prayerMap(valueFor) {
  return Object.fromEntries(prayerNames.map((name) => [name, valueFor(name)]));
}

export function qadaCount(value) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : 0;
}

export function completedCount(record) {
  return prayerNames.filter((name) => record?.prayers[name]).length;
}

export function prayerHistory(records, start, today) {
  const pending = prayerMap(() => []);
  const settled = prayerMap(() => 0);
  const paidOn = {};
  let streak = 0;

  // Replay days in order. Empty dates count too, but today stays open until midnight.
  const last = dayNumber(today);
  for (let day = dayNumber(start); day <= last; day++) {
    const date = dateAt(day);
    const record = records[date];
    if (completedCount(record) === prayerNames.length) streak++;
    else if (day < last) streak = 0;

    for (const name of prayerNames) {
      const dates = pending[name];
      if (day < last && !record?.prayers[name]) dates.push(date);

      // Each payment settles only the oldest matching debt already incurred.
      // Extra payments on one day cannot be used as credit on future days.
      const amount = Math.min(qadaCount(record?.qada[name]), dates.length - settled[name]);
      for (let i = 0; i < amount; i++) {
        const owedDate = dates[settled[name]++];
        paidOn[owedDate] ??= {};
        paidOn[owedDate][name] = date;
      }
    }
  }

  const balances = prayerMap((name) => pending[name].length - settled[name]);
  const oldest = prayerMap((name) => pending[name][settled[name]]);
  const total = Object.values(balances).reduce((sum, count) => sum + count, 0);
  return { start, today, total, streak, balances, oldest, paidOn };
}

export function dayStatus(date, record, history) {
  const tracked = date >= history.start && date <= history.today;
  const complete = tracked && completedCount(record) === prayerNames.length;
  const paid = history.paidOn[date] ?? {};
  const missing = tracked && date < history.today
    ? prayerNames.filter((name) => !record?.prayers[name] && !paid[name])
    : [];
  return { tracked, complete, paid, missing };
}
