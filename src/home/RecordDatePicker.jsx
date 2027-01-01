import { useEffect, useRef, useState } from 'react';
import { ChevronIcon } from '../AppIcons.jsx';
import { CalendarIcon } from '../PrayerSection.jsx';
import { calendarDays, monthStart } from '../lib/prayers.js';

const weekdays = ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'];
const monthLabel = new Intl.DateTimeFormat('ms-MY', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export function RecordMonth({ selectedDate, today, choose }) {
  const [month, setMonth] = useState(() => monthStart(selectedDate));
  const label = monthLabel.format(new Date(month));
  return (
    <>
      <div className="calendar-toolbar">
        <button type="button" aria-label="Bulan sebelumnya" disabled={month <= '0001-01-01'}
          onClick={() => setMonth(monthStart(month, -1))}><ChevronIcon /></button>
        <strong aria-live="polite">{label}</strong>
        <button type="button" aria-label="Bulan seterusnya" disabled={month >= monthStart(today)}
          onClick={() => setMonth(monthStart(month, 1))}><ChevronIcon /></button>
      </div>
      <div className="calendar-grid">
        {weekdays.map(day => <span key={day}>{day}</span>)}
        {calendarDays(month, true).map(date => {
          if (date.slice(0, 7) !== month.slice(0, 7)) return <i key={date} aria-hidden="true" />;
          const day = Number(date.slice(-2));
          return (
            <button type="button" key={date} className="calendar-day" aria-label={day + ' ' + label}
              aria-pressed={date === selectedDate} aria-current={date === today ? 'date' : undefined}
              disabled={date > today} onClick={() => choose(date)}>{day}</button>
          );
        })}
      </div>
    </>
  );
}

export default function RecordDatePicker({ selectedDate, today, selectDate }) {
  const dialog = useRef(null);
  const [visible, setVisible] = useState(false);

  // Never leave a picker open when the Home Screen app resumes.
  useEffect(() => {
    const picker = dialog.current;
    const close = () => picker.close();
    const onVisibility = () => { if (document.hidden) close(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', close);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', close);
    };
  }, []);

  function open() {
    setVisible(true);
    dialog.current.showModal();
  }

  function choose(date) {
    selectDate(date);
    dialog.current.close();
  }

  return (
    <>
      <button type="button" className="home-date" aria-label="Pilih tarikh rekod"
        aria-haspopup="dialog" onClick={open}><CalendarIcon /></button>
      <dialog ref={dialog} className="record-date-picker" aria-label="Pilih tarikh rekod"
        onClose={() => setVisible(false)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div>
          {visible && <RecordMonth selectedDate={selectedDate} today={today} choose={choose} />}
          <div className="record-date-buttons">
            <button type="button" onClick={() => dialog.current.close()}>Tutup</button>
            <button type="button" onClick={() => choose(today)}>Hari ini</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
