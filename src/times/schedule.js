import { addDays, validDate } from '../lib/prayers.js';
import { byCode } from './zones.js';
import { validHijri } from './hijri.js';

export const labels = ['Subuh', 'Syuruk', 'Zohor', 'Asar', 'Maghrib', 'Isyak'];
const fields = ['fajr', 'syuruk', 'dhuhr', 'asr', 'maghrib', 'isha'];
const months = 'jan feb mac apr mei jun jul ogos sep okt nov dis'.split(' ');
const english = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
const pad = n => String(n).padStart(2, '0');

export function jakimUrl(code) {
  if (!byCode.has(code)) throw new Error('Kod zon tidak sah');
  return 'https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&zone=' + code + '&period=year';
}

// Malaysia uses UTC+08:00 year-round, even when the phone is set to a different time zone.
export function malaysiaClock(ms) {
  const local = new Date(ms + 8 * 3600000).toISOString();
  return { date: local.slice(0, 10), time: local.slice(11, 16) };
}

function parseDate(value) {
  const [day, month, year] = String(value).toLowerCase().split('-');
  const index = Math.max(months.indexOf(month), english.indexOf(month));
  return year + '-' + pad(index + 1) + '-' + pad(day);
}

export function validTimes(times) {
  return Array.isArray(times) && times.length === fields.length &&
    times.every((time, i) => typeof time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time)
      && (i === 0 || time > times[i - 1]));
}

// The sky follows the current interval, even when the countdown points to tomorrow.
const skies = ['fajar', 'pagi', 'tengah-hari', 'petang', 'senja', 'malam'];
export function skyAt(time, times) {
  if (!validTimes(times)) {
    // A broad day/night palette for location setup, loading and offline errors only.
    return time >= '07:00' && time < '19:00' ? 'pagi' : 'malam';
  }
  for (let i = times.length - 1; i >= 0; i--) {
    if (time >= times[i]) return skies[i];
  }
  return 'malam';
}

// Keys always contain the year, month and day. Never use an array index as a date.
export function parseJakim(response, code) {
  return parseJakimCalendar(response, code).days;
}

export function parseJakimCalendar(response, code) {
  if (response?.zone !== code || !Array.isArray(response.prayerTime) || !/^OK!?$/i.test(response.status)) {
    throw new Error('Respons e-Solat tidak sepadan');
  }
  const days = {};
  const hijri = {};
  for (const row of response.prayerTime) {
    const date = parseDate(row.date);
    const times = fields.map(key => String(row[key]).replace(/^(\d\d:\d\d):[0-5]\d$/, '$1'));
    if (!validDate(date) || !validTimes(times)) continue;
    days[date] = times;
    if (validHijri(row.hijri)) hijri[date] = row.hijri;
  }
  return { days, hijri };
}

export function parseMirror(response, code) {
  if (response?.zone !== code || !Array.isArray(response.prayers)) throw new Error('Zon tidak sepadan');
  const days = {};
  for (const row of response.prayers) {
    if (!fields.every(key => Number.isInteger(row[key]) && row[key] > 0 && row[key] < 1e10)) continue;
    const instants = fields.map(key => malaysiaClock(row[key] * 1000));
    const { date } = instants[0];
    const times = instants.map(value => value.time);
    if (instants.every(value => value.date === date) && validTimes(times) &&
        Number(row.day) === Number(date.slice(8)) && Number(response.year) === Number(date.slice(0, 4))) {
      days[date] = times;
    }
  }
  return days;
}

export function nextPrayer(days, { date, time }) {
  const today = days[date];
  if (!validTimes(today)) return null;
  // Syuruk is shown as a reference only and never counted as a fardu prayer.
  const index = today.findIndex((at, i) => i !== 1 && at > time);
  const tomorrow = index === -1;
  const nextDate = tomorrow ? addDays(date, 1) : date;
  if (tomorrow && !validTimes(days[nextDate])) return null;
  const nextTime = days[nextDate][tomorrow ? 0 : index];
  const minutes = (Date.parse(nextDate + 'T' + nextTime + ':00+08:00') -
    Date.parse(date + 'T' + time + ':00+08:00')) / 60000;
  return { index, name: tomorrow ? 'Subuh esok' : labels[index], time: nextTime, minutes };
}
