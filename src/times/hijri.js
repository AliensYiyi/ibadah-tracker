import calendars from './hijri-years.json' with { type: 'json' };
import { validDate } from '../lib/prayers.js';

const months = [
  'Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jamadilawal', 'Jamadilakhir',
  'Rejab', 'Syaaban', 'Ramadan', 'Syawal', 'Zulkaedah', 'Zulhijah',
];

export function validHijri(value) {
  return typeof value === 'string' && /^[1-9]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|30)$/.test(value);
}

// The first day of the Gregorian year and each Hijri month are enough for offline use.
export function yearAnchors(hijri) {
  return Object.fromEntries(Object.entries(hijri).filter(([date, value]) =>
    date.endsWith('-01-01') || value.endsWith('-01')));
}

function fromCalendar(date) {
  const year = calendars[date.slice(0, 4)];
  if (!year) return null;
  const start = Object.keys(year).filter(key => key <= date).sort().at(-1);
  if (!start) return null;
  const [hYear, month, first] = year[start].split('-').map(Number);
  // Use civil dates in UTC so the same selected record is stable across time zones.
  const day = first + (Date.parse(date) - Date.parse(start)) / 86400000;
  return day <= 30 ? [hYear, month, day] : null;
}

function estimate(date) {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB-u-ca-islamic-civil-nu-latn', {
      day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC',
    });
    if (!formatter.resolvedOptions().calendar.startsWith('islamic')) return null;
    const parts = Object.fromEntries(formatter.formatToParts(new Date(date)).map(p => [p.type, Number(p.value)]));
    return [parts.year, parts.month, parts.day];
  } catch {
    return null;
  }
}

export function hijriDate(date, live) {
  if (!validDate(date)) return null;
  const exact = validHijri(live) ? live.split('-').map(Number) : fromCalendar(date);
  const [year, month, day] = exact ?? estimate(date) ?? [];
  if (!(year > 0 && months[month - 1] && day >= 1 && day <= 30)) return null;
  return { label: day + ' ' + months[month - 1] + ' ' + year + 'H', estimated: !exact };
}
