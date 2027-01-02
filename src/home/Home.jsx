import { Beads, BookIcon, ChevronIcon, DuaIcon, TickIcon } from '../AppIcons.jsx';
import { FlameIcon, HistoryIcon } from '../PrayerSection.jsx';
import RecordDatePicker from './RecordDatePicker.jsx';
import { GuideButton } from '../guide/PrayerGuide.jsx';
import { completedCount, prayerNames } from '../lib/prayers.js';
import { readings } from '../doa/readings.js';
import { dayReading } from '../quran/progress.js';
import { hijriDate } from '../times/hijri.js';
import { PrayerTimeCard, usePrayerTimes } from '../times/PrayerTimes.jsx';
import './home.css';

const recordDate = new Intl.DateTimeFormat('ms-MY', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});
const dayLabel = new Intl.DateTimeFormat('ms-MY', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const formatDay = date => dayLabel.format(new Date(date));

export function HomeHeader({ selectedDate, today, selectDate, hijri }) {
  const isToday = selectedDate === today;
  const lunar = hijriDate(selectedDate, hijri);
  return (
    <header className="home-header">
      <h2>{isToday ? 'Assalamualaikum' : 'Rekod harian'}
        {isToday && <svg aria-hidden="true" width="26" height="23" viewBox="0 0 28 25" fill="currentColor">
          <path d="M10 5q1.5 8 9 9-7.5 1-9 10-1.5-9-9-10 7.5-1 9-9Zm11-5q.8 5 6 6-5.2 1-6 6-.8-5-6-6 5.2-1 6-6Z" />
        </svg>}
      </h2>
      <div className="home-dates" aria-live="polite" aria-atomic="true">
        <time dateTime={selectedDate}>{recordDate.format(new Date(selectedDate))}</time>
        {lunar && (
          <span className="home-hijri" title={lunar.estimated ? 'Anggaran tarikh Hijrah' : 'Takwim Malaysia · JAKIM'}>
            {lunar.estimated && <span aria-label="Anggaran">≈ </span>}{lunar.label}
          </span>
        )}
      </div>
      <div className="home-date-actions">
        {!isToday && <button type="button" onClick={() => selectDate(today)}>Hari ini</button>}
        <RecordDatePicker selectedDate={selectedDate} today={today} selectDate={selectDate} />
      </div>
    </header>
  );
}

function PrayerCard({ daily, history, date, updatePrayer, openCalendar, openQada }) {
  const today = date === history.today;
  const tracked = date >= history.start;
  const count = completedCount(daily);
  const oldest = Object.values(history.oldest).filter(Boolean).sort()[0];
  const madeUp = prayerNames.reduce((sum, name) => sum + daily.qada[name], 0);
  const when = today ? 'hari ini' : formatDay(date);

  return (
    <section className="home-card home-prayers" aria-labelledby="home-prayer-title">
      <div className="home-prayer-head">
        <h3 id="home-prayer-title">Solat {when}</h3>
        {tracked && <span className={'home-count' + (count === prayerNames.length ? ' full' : '')}
          aria-live="polite" aria-atomic="true">{count}/{prayerNames.length}</span>}
        <button type="button" aria-label="Lihat kalendar solat" onClick={() => openCalendar(date)}>
          Kalendar <ChevronIcon />
        </button>
      </div>
      {tracked ? (
        <div className="home-checklist" role="group" aria-label="Tanda solat fardu">
          {prayerNames.map(name => (
            <label key={name}>
              <input type="checkbox" checked={daily.prayers[name]}
                onChange={event => updatePrayer(name, event.target.checked)} />
              <span className="home-check" aria-hidden="true"><TickIcon /></span>
              <span>{name}</span>
            </label>
          ))}
        </div>
      ) : (
        <p className="home-before">Rekod solat bermula pada {formatDay(history.start)}.</p>
      )}
      <div className="home-metrics">
        <div>
          <span className="metric-streak"><FlameIcon /> Streak</span>
          <strong>{history.streak} <small>hari</small></strong>
        </div>
        <button type="button" onClick={() => openCalendar(oldest ?? history.today)}
          aria-label={'Baki qada ' + history.total + ' waktu, lihat kalendar solat'}>
          <span><HistoryIcon /> Baki qada</span>
          <strong>{history.total} <small>waktu</small><ChevronIcon /></strong>
        </button>
        <button type="button" onClick={openQada} disabled={!tracked}
          aria-label={'Qada ' + when + ', ' + madeUp + ' waktu, buka rekod qada'}>
          <span>Qada {when}</span>
          <strong>{tracked ? madeUp : '–'} <small>waktu</small>{tracked && <ChevronIcon />}</strong>
        </button>
      </div>
    </section>
  );
}

function Activity({ icon, title, subtitle, value, onClick }) {
  return (
    <button type="button" className="home-activity" onClick={onClick}>
      <span className="activity-icon">{icon}</span>
      <span className="activity-name">{title}{subtitle && <small>{subtitle}</small>}</span>
      <span className="activity-value">{value}</span>
      <ChevronIcon />
    </button>
  );
}

function Activities({ daily, book, date, changeTab }) {
  const { total } = dayReading(book, date);
  const pages = Number(daily.quran.pages);
  const read = total > 0 ? total.toLocaleString('en-MY') + ' ayat' :
    pages > 0 ? pages + ' muka surat' : '0 ayat';
  const { dhikr } = daily;
  const recorded = dhikr.entries.filter(item => item.manual + item.wirid > 0);
  const zikirLabel = recorded.length > 1 ? recorded.length + ' jenis zikir' : recorded[0]?.name ?? 'Pilih zikir';
  return (
    <section className="home-card home-activities" aria-label="Amalan harian">
      <Activity title="Al-Quran" icon={<BookIcon />} subtitle={'Streak ' + book.streak + ' hari'}
        value={read} onClick={() => changeTab('Al-Quran')} />
      <Activity title="Zikir" icon={<Beads />} subtitle={zikirLabel}
        value={dhikr.count + ' kali'} onClick={() => changeTab('Zikir')} />
      <Activity title="Doa Harian" icon={<DuaIcon />} subtitle="Doa dan ayat pilihan"
        value={readings.length + ' bacaan'} onClick={() => changeTab('Doa Harian')} />
    </section>
  );
}

export default function Home({ tracker, updatePrayer, openCalendar, openQada, openWirid, changeTab }) {
  const { daily, selectedDate, history, quranBook } = tracker;
  const times = usePrayerTimes();
  return (
    <>
      <HomeHeader selectedDate={selectedDate} today={history.today} selectDate={tracker.selectDate}
        hijri={times.current?.data?.hijri?.[selectedDate]} />
      <div className="home">
        <PrayerTimeCard {...times} />
        <div className="home-record">
          <PrayerCard daily={daily} date={selectedDate} history={history} updatePrayer={updatePrayer}
            openCalendar={openCalendar} openQada={openQada} />
          <div className="home-links">
            <button type="button" onClick={openWirid} aria-haspopup="dialog" aria-controls="wirid"
              aria-label="Wirid dan doa selepas solat"><Beads /> Wirid &amp; Doa</button>
            <GuideButton onClick={() => changeTab('Kaifiat Solat')} />
          </div>
        </div>
        <Activities daily={daily} date={selectedDate} book={quranBook} changeTab={changeTab} />
      </div>
    </>
  );
}
