import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { setTimeout as pause } from 'node:timers/promises';
import { byCode } from '../src/times/zones.js';
import { jakimUrl, malaysiaClock, parseJakimCalendar } from '../src/times/schedule.js';
import { yearAnchors } from '../src/times/hijri.js';

const requested = process.argv.slice(2);
const codes = requested.length ? [...new Set(requested)] : [...byCode.keys()];
if (!codes.every(code => byCode.has(code))) throw new Error('Semak kod zon e-Solat.');
const folder = new URL('../src/times/takwim/', import.meta.url);
await mkdir(folder, { recursive: true });
const year = Number(malaysiaClock(Date.now()).date.slice(0, 4));
const count = (Date.UTC(year + 1, 0) - Date.UTC(year, 0)) / 86400000;
let failures = 0;
let calendarSaved = false;
for (const code of codes) {
  try {
    const response = await fetch(jakimUrl(code), { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const { days, hijri } = parseJakimCalendar(await response.json(), code);
    if (Object.keys(days).length !== count || !Object.keys(days).every(d => d.startsWith(year + '-'))) {
      throw new Error('Takwim tahun ' + year + ' tidak lengkap.');
    }
    if (!calendarSaved && Object.keys(hijri).length === count) {
      const file = new URL('../hijri-years.json', folder);
      const calendars = JSON.parse(await readFile(file, 'utf8'));
      calendars[year] = yearAnchors(hijri);
      await writeFile(file, JSON.stringify(calendars, null, 2) + '\n', 'utf8');
      calendarSaved = true;
    }
    const json = JSON.stringify({ code, days }).replace(/,"(?=\d{4}-)/g, ',\n"');
    await writeFile(new URL(code + '.json', folder), json + '\n', 'utf8');
    console.log(code, year, count, 'hari');
  } catch (error) {
    console.error(code, error.message);
    failures++;
  }
  if (code !== codes.at(-1)) await pause(900);
}
if (failures) process.exitCode = 1;
