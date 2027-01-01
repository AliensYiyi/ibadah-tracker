import { useState } from 'react';
import {
  addDays, calendarDays, completedCount, dayStatus, monthStart, prayerNames, validDate,
} from './lib/prayers.js';
import './prayers.css';

const weekdays = ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'];
const monthLabel = new Intl.DateTimeFormat('ms-MY', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat('ms-MY', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const formatDate = (date) => shortDate.format(new Date(date));

function Icon({ children }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function HistoryIcon() {
  return <Icon><path d="M3 4v5h5M3.5 9a9 9 0 1 1 .8 8M12 7v5l3 2" /></Icon>;
}

export function FlameIcon() {
  return (
    <Icon>
      <path d="M13 2c1 6-5 6-4 11-2-1-3-3-3-4C.5 17 7 22 12 22c8 0 12-9 1-20Z" />
      <path d="M12 22c-3-1-3-4 1-8 3 4 3 7-1 8Z" fill="currentColor" />
    </Icon>
  );
}

export function CalendarIcon() {
  return (
    <Icon>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M7.5 3v4m9-4v4M3 10h18M8 14h1m3 0h1m3 0h.2M8 17h1m3 0h1" />
    </Icon>
  );
}

function PrayerSummary({ history, showDebt }) {
  return (
    <section className="prayer-summary" aria-label="Statistik solat keseluruhan">
      <div className="prayer-totals" aria-live="polite" aria-atomic="true">
        <div>
          <span><HistoryIcon />Baki qada</span>
          <strong>{history.total}</strong> waktu
        </div>
        <div>
          <span><FlameIcon />Streak</span>
          <strong>{history.streak}</strong> hari
        </div>
      </div>
      <div className="balance-list">
        {prayerNames.map((name) => {
          const count = history.balances[name];
          return (
            <button
              type="button"
              key={name}
              disabled={!count}
              aria-label={`Baki ${name} ${count} waktu${count ? ', lihat tarikh tertua' : ''}`}
              onClick={() => showDebt(history.oldest[name])}
            >
              {name}
              <strong>{count}</strong>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function dateDescription(date, status, today) {
  const label = formatDate(date);
  if (status.missing.length) return label + ', belum diqada ' + status.missing.join(', ');
  if (status.complete) return label + ', lengkap 5 waktu';
  if (Object.keys(status.paid).length) return label + ', selesai diqada';
  if (date === today) return label + ', hari ini';
  if (date < today) return label + ', sebelum penjejakan';
  return label;
}

function PrayerCalendar({ tracker, expanded, setExpanded, goToQada }) {
  const { history, records, selectedDate, selectDate, changeStart, daily } = tracker;
  const { today } = history;
  const cells = calendarDays(selectedDate, expanded);
  const selected = dayStatus(selectedDate, daily, history);
  const payments = Object.entries(selected.paid);
  const canAdvance = expanded ? monthStart(selectedDate, 1) <= today : cells.at(-1) < today;
  const period = expanded ? 'Bulan' : 'Minggu';

  function move(direction) {
    const date = expanded ? monthStart(selectedDate, direction) : addDays(selectedDate, direction * 7);
    selectDate(date < today ? date : today);
  }

  return (
    <section className="panel prayer-calendar" id="prayer-calendar" aria-label="Kalendar solat">
      <div className="calendar-toolbar">
        <button type="button" className="calendar-title" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {monthLabel.format(new Date(selectedDate))}
          <Icon><path d={expanded ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} /></Icon>
        </button>
        <button type="button" className="jump-today" onClick={() => selectDate(today)}>Hari ini</button>
        <button type="button" aria-label={period + ' sebelumnya'} onClick={() => move(-1)}>
          <Icon><path d="m15 6-6 6 6 6" /></Icon>
        </button>
        <button type="button" aria-label={period + ' seterusnya'} disabled={!canAdvance} onClick={() => move(1)}>
          <Icon><path d="m9 6 6 6-6 6" /></Icon>
        </button>
      </div>
      <div className="calendar-grid">
        {weekdays.map((day) => <span key={day}>{day}</span>)}
        {cells.map((date) => {
          if (expanded && date.slice(0, 7) !== selectedDate.slice(0, 7)) {
            return <i key={date} aria-hidden="true" />;
          }
          const status = dayStatus(date, records[date], history);
          const state = status.missing.length ? 'owed' : status.complete ? 'complete'
            : Object.keys(status.paid).length ? 'settled' : '';
          return (
            <button
              type="button"
              key={date}
              className={`calendar-day ${state} ${status.tracked ? '' : 'outside'}`}
              aria-label={dateDescription(date, status, today)}
              aria-pressed={date === selectedDate}
              aria-current={date === today ? 'date' : undefined}
              disabled={date > today}
              onClick={() => selectDate(date)}
            >
              {Number(date.slice(-2))}
              <i aria-hidden="true" />
            </button>
          );
        })}
      </div>
      {expanded && (
        <div className="calendar-key">
          <span className="complete"><i />Lengkap</span>
          <span className="owed"><i />Baki qada</span>
          <span className="settled"><i />Diqada</span>
        </div>
      )}
      <div className="day-details" aria-live="polite">
        {!selected.tracked && (
          <>
            <p>Penjejakan bermula pada {formatDate(history.start)}. Jika diawalkan, setiap hari kosong akan menambah 5 waktu.</p>
            <button type="button" onClick={() => changeStart(selectedDate)}>
              Mula kira dari {formatDate(selectedDate)}
            </button>
          </>
        )}
        {!!selected.missing.length && (
          <div className="outstanding-detail">
            <span>Belum diqada · {formatDate(selectedDate)}</span>
            <strong>{selected.missing.join(', ')}</strong>
            <button type="button" onClick={goToQada}>Catat qada hari ini</button>
          </div>
        )}
        {payments.map(([name, paidDate]) => (
          <p key={name}><strong>{name}</strong> diqada pada {formatDate(paidDate)}</p>
        ))}
      </div>
    </section>
  );
}

function TrackingSettings({ history, changeStart }) {
  const [date, setDate] = useState(history.start);
  return (
    <details className="tracking-settings">
      <summary>Kiraan sejak {formatDate(history.start)}</summary>
      <p>Selepas tengah malam, setiap waktu yang kosong masuk ke baki qada. Sehari tanpa rekod dikira 5 waktu.</p>
      <p>Streak dikira apabila semua 5 waktu ditanda setiap hari berturut-turut. Qada mengurangkan baki waktu yang sama, bermula dari tarikh paling awal.</p>
      <label htmlFor="start-date">Tarikh mula penjejakan</label>
      <div>
        <input
          type="date"
          id="start-date"
          value={date}
          max={history.today}
          onChange={(event) => setDate(event.target.value)}
        />
        <button
          type="button"
          disabled={!validDate(date) || date > history.today || date === history.start}
          onClick={() => changeStart(date)}
        >
          Simpan
        </button>
      </div>
      <p>Menukar tarikh mula mengira semula baki dan streak. Semua rekod asal kekal disimpan.</p>
    </details>
  );
}

function QadaCounters({ tracker, updateQada }) {
  const { daily, history, selectedDate } = tracker;
  const total = Object.values(daily.qada).reduce((sum, count) => sum + count, 0);

  return (
    <section className="panel qada-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{selectedDate === history.today ? 'Hari ini' : formatDate(selectedDate)}</p>
          <h3>Qada solat</h3>
        </div>
        <span className="badge">{total} waktu</span>
      </div>
      <p className="panel-description">Catat jumlah qada yang dibuat pada {formatDate(selectedDate)}.</p>
      <div className="qada-list">
        {prayerNames.map((name) => (
          <div className="qada-row" key={name}>
            <div>
              <strong>{name}</strong>
              <span>Baki {history.balances[name]}</span>
            </div>
            <div className="qada-counter">
              <button
                type="button"
                className="counter-button"
                aria-label={`Kurangkan qada ${name}`}
                disabled={!daily.qada[name]}
                onClick={() => updateQada(name, daily.qada[name] - 1)}
              >
                −
              </button>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                value={daily.qada[name]}
                aria-label={`Jumlah qada ${name}`}
                onFocus={(event) => event.target.select()}
                onChange={(event) => updateQada(name, event.target.value)}
              />
              <button
                type="button"
                className="counter-button add"
                aria-label={`Tambah qada ${name}`}
                onClick={() => updateQada(name, daily.qada[name] + 1)}
              >
                +1
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function PrayerSection({ tracker, calendarOpen, setCalendarOpen, qadaSection, openQada, updatePrayer, updateQada, children }) {
  const { history, daily, selectedDate, selectDate, changeStart } = tracker;
  const isToday = selectedDate === history.today;

  function showDebt(date) {
    selectDate(date);
    setCalendarOpen(true);
  }

  function goToQada() {
    selectDate(history.today);
    openQada();
  }

  return (
    <div className="prayer-page">
      <PrayerSummary history={history} showDebt={showDebt} />
      {children}
      <PrayerCalendar tracker={tracker} expanded={calendarOpen} setExpanded={setCalendarOpen} goToQada={goToQada} />
      {selectedDate >= history.start && (
        <>
          <section className="panel fardu-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{isToday && 'Hari ini · '}{formatDate(selectedDate)}</p>
                <h3>Solat fardu</h3>
              </div>
              <span className="badge">{completedCount(daily)}/5</span>
            </div>
            <div className="prayer-list">
              {prayerNames.map((name) => (
                <label className="prayer-row prayer-check" key={name}>
                  <span className="prayer-icon" aria-hidden="true">☼</span>
                  <strong>{name}</strong>
                  <input
                    type="checkbox"
                    checked={daily.prayers[name]}
                    onChange={(event) => updatePrayer(name, event.target.checked)}
                  />
                </label>
              ))}
            </div>
          </section>
          <div ref={qadaSection} tabIndex="-1" className="qada-anchor">
            <QadaCounters tracker={tracker} updateQada={updateQada} />
          </div>
        </>
      )}
      <TrackingSettings key={history.start} history={history} changeStart={changeStart} />
    </div>
  );
}
