import { readDhikr } from '../zikir/counts.js';
import { prayerMap, qadaCount, validDate } from './prayers.js';

export const recordPrefix = 'ibadah-tracker-daily-';
export const trackingKey = 'ibadah-tracker-start';

export function createDailyData(saved = {}) {
  return {
    ...saved,
    prayers: prayerMap((name) => {
      const status = saved.prayers?.[name];
      return status === true || status === 'Selesai';
    }),
    qada: prayerMap((name) => qadaCount(saved.qada?.[name])),
    fasting: { type: 'Tidak berpuasa', completed: false, ...saved.fasting },
    quran: { surah: '', pages: '', note: '', ...saved.quran },
    dhikr: readDhikr(saved.dhikr),
  };
}

export function readRecords(storage, today) {
  const records = {};
  let first = today;
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(recordPrefix)) continue;
    const date = key.slice(recordPrefix.length);
    if (!validDate(date)) continue;
    try {
      const saved = JSON.parse(storage.getItem(key));
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) continue;
      records[date] = createDailyData(saved);
      if (date < first) first = date;
    } catch {
      // Ignore a damaged entry without replacing it or losing other dates.
    }
  }
  const storedStart = storage.getItem(trackingKey);
  const start = validDate(storedStart) && storedStart <= today ? storedStart : first;
  return { records, start };
}
