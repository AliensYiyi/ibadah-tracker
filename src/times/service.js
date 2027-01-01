import { jakimUrl, parseJakimCalendar, parseMirror, validTimes } from './schedule.js';
import { byCode } from './zones.js';

const oneDay = 86400000;
const storageKey = 'waktu-solat:jadual:v1:';
const imports = import.meta.env ? import.meta.glob('./takwim/*.json') : {};

export async function fetchJSON(url, timeout = 5500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (!response.ok) throw new Error('Tidak dapat memuatkan data');
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function bundled(code) {
  const module = await imports['./takwim/' + code + '.json']?.();
  return module?.default;
}

function readCache(code) {
  try { return JSON.parse(localStorage.getItem(storageKey + code)); }
  catch { return null; }
}

function writeCache(value) {
  try { localStorage.setItem(storageKey + value.code, JSON.stringify(value)); }
  catch { /* A private tab can still display a validated response. */ }
}

export function scheduleService({ getJSON = fetchJSON, local = bundled, read = readCache,
  write = writeCache, now = Date.now } = {}) {
  const pending = new Map();

  async function load(code, date) {
    const saved = read(code);
    const usable = result => result?.code === code && validTimes(result.days?.[date]);
    const age = now() - saved?.savedAt;
    if (usable(saved) && age >= 0 && age < oneDay) return { ...saved, cached: true };

    const save = (days, source, hijri) => {
      if (!validTimes(days[date])) throw new Error('Tarikh takwim tidak sepadan');
      const data = { code, source, savedAt: now(), days, hijri };
      write(data);
      return data;
    };
    try {
      const response = await getJSON(jakimUrl(code));
      const { days, hijri } = parseJakimCalendar(response, code);
      return save(days, 'jakim', hijri);
    } catch {
      // A static host may not be allowed to read a cross-origin JAKIM response.
      // Prefer an official annual copy over contacting a third-party mirror.
      try {
        const copy = await local(code);
        if (usable(copy) && !(usable(saved) && saved.source === 'jakim')) {
          return { ...save(copy.days, 'jakim'), cached: true };
        }
      } catch { /* The bundled file might not be available while offline. */ }
      if (usable(saved) && saved.source === 'jakim') return { ...saved, cached: true };
    }
    try {
      const month = Number(date.slice(5, 7));
      const url = 'https://api.waktusolat.app/v2/solat/' + code + '?year=' + date.slice(0, 4) + '&month=' + month;
      return save(parseMirror(await getJSON(url), code), 'mirror');
    } catch {
      if (usable(saved)) return { ...saved, cached: true };
      throw new Error('Jadual untuk zon ini belum dapat dimuatkan.');
    }
  }

  return function loadSchedule(code, date) {
    if (!byCode.has(code)) return Promise.reject(new Error('Kod zon tidak sah'));
    const key = code + date;
    if (!pending.has(key)) pending.set(key, load(code, date).finally(() => pending.delete(key)));
    return pending.get(key);
  };
}

export const loadSchedule = scheduleService();
