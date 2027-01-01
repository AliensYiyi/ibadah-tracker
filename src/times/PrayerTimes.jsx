import { useEffect, useState } from 'react';
import { labels, malaysiaClock, nextPrayer, skyAt } from './schedule.js';
import { loadSchedule } from './service.js';
import { byCode } from './zones.js';
import ZonePicker from './ZonePicker.jsx';
import Skyline from './Skyline.jsx';
import './times.css';

const zoneKey = 'waktu-solat:zon:v1';
const dateFormat = new Intl.DateTimeFormat('ms-MY', {
  timeZone: 'Asia/Kuala_Lumpur', month: 'short', day: 'numeric',
});

function initialZone() {
  try { return byCode.get(localStorage.getItem(zoneKey)); }
  catch { return undefined; }
}

function useClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    let timer;
    function tick() {
      clearTimeout(timer);
      const stamp = Date.now();
      setNow(stamp);
      timer = setTimeout(tick, 60000 - stamp % 60000 + 50);
    }
    tick();
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('pageshow', tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', tick);
      window.removeEventListener('pageshow', tick);
    };
  }, []);
  return now;
}

function remaining(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return [hours && hours + ' jam', mins && mins + ' min'].filter(Boolean).join(' ') + ' lagi';
}

function NextPrayer({ next, times }) {
  return (
    <div className="time-next">
      <strong>
        {next && <span className="time-hidden">Solat seterusnya, </span>}
        {next ? next.name : 'Isyak'} <time>{next?.time ?? times[5]}</time>
      </strong>
      <p>{next ? remaining(next.minutes) : 'Waktu terakhir hari ini'}</p>
    </div>
  );
}

export function Times({ data, clock, next = nextPrayer(data.days, clock) }) {
  const today = data.days[clock.date];
  return (
    <div className="time-schedule">
      <dl className="time-list">
        {labels.map((label, i) => (
          <div key={label} className={next?.index === i ? 'time-upcoming' : ''}>
            <dt>{label}</dt><dd><time>{today[i]}</time></dd>
          </div>
        ))}
      </dl>
      <div className="time-source">
        <span>
          <a href="https://www.e-solat.gov.my/" target="_blank" rel="noreferrer">e-Solat JAKIM</a>
          {data.source === 'mirror' && <> melalui <a href="https://api.waktusolat.app/" target="_blank" rel="noreferrer">Waktu Solat API</a></>}
          {data.cached && ' · Tersimpan'}
        </span>
        <time dateTime={clock.date}>Hari ini · {dateFormat.format(new Date(clock.date))} MYT</time>
      </div>
    </div>
  );
}

// Keep the location picker mounted while changing dates or waiting for data.
export function PrayerTimeCard({ zone, saved = true, changeZone, current, clock, retry }) {
  const data = current?.data;
  const next = data ? nextPrayer(data.days, clock) : null;
  const sky = skyAt(clock.time, data?.days[clock.date]);
  const delayed = zone && !data;
  return (
    <section className={'prayer-times' + (!zone ? ' needs-zone' : '')} data-sky={sky} aria-labelledby="time-title">
      <div className="time-banner">
        <Skyline sky={sky} />
        <h3 id="time-title" className={zone ? 'time-hidden' : undefined}>Waktu solat{zone && ' hari ini'}</h3>
        {!zone && <p className="time-intro">Pilih kawasan untuk lihat jadual e-Solat JAKIM.</p>}
        <ZonePicker zone={zone} onSelect={changeZone} />
        {data && <NextPrayer next={next} times={data.days[clock.date]} />}
        {delayed && (current?.failed ? (
          <div className="time-status" role="alert">
            <p>Jadual hari ini tidak dapat dimuatkan.</p>
            <button type="button" onClick={retry}>Cuba lagi</button>
            <a href="https://www.e-solat.gov.my/" target="_blank" rel="noreferrer">e-Solat JAKIM ↗</a>
          </div>
        ) : <div className="time-status" role="status">Memuatkan jadual e-Solat JAKIM…</div>)}
      </div>
      {data && <Times data={data} clock={clock} next={next} />}
      {!saved && <p className="zone-warning" role="alert">Pilihan zon hanya tersedia untuk sesi ini.</p>}
    </section>
  );
}

export function usePrayerTimes() {
  const [zone, setZone] = useState(initialZone);
  const [saved, setSaved] = useState(true);
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const now = useClock();
  const clock = malaysiaClock(now);
  const { date } = clock;
  const code = zone?.code;
  const current = result?.code === code && result?.date === date ? result : null;

  function changeZone(value) {
    setZone(byCode.get(value));
    setAttempt(count => count + 1);
    try {
      localStorage.setItem(zoneKey, value);
      setSaved(true);
    } catch { setSaved(false); }
  }

  useEffect(() => {
    if (!code) return;
    let active = true;
    setResult(null);
    loadSchedule(code, date).then(
      data => { if (active) setResult({ code, date, data }); },
      () => { if (active) setResult({ code, date, failed: true }); },
    );
    return () => { active = false; };
  }, [code, date, attempt]);

  useEffect(() => {
    if (!current?.failed) return;
    const retry = () => setAttempt(count => count + 1);
    window.addEventListener('online', retry);
    return () => window.removeEventListener('online', retry);
  }, [current?.failed]);

  return { zone, saved, changeZone, current, clock, retry: () => setAttempt(count => count + 1) };
}
