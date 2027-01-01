import { useRef, useState } from 'react';
import useTracker from './useTracker.js';
import { qadaCount } from './lib/prayers.js';
import PrayerSection, { CalendarIcon } from './PrayerSection.jsx';
import { HomeIcon, MosqueIcon, BookIcon, MoonIcon, Beads } from './AppIcons.jsx';
import Home from './home/Home.jsx';
import PrayerGuide, { GuideButton } from './guide/PrayerGuide.jsx';
import WiridReader, { WiridButton } from './wirid/Wirid.jsx';
import QuranSection from './quran/QuranSection.jsx';

const navItems = [
  ['Utama', HomeIcon],
  ['Solat', MosqueIcon],
  ['Puasa', MoonIcon],
  ['Al-Quran', BookIcon],
  ['Zikir', Beads],
];

function App() {
  const [activeTab, setActiveTab] = useState('Utama');
  const showGuide = activeTab === 'Kaifiat Solat';
  const currentMenu = showGuide ? 'Solat' : activeTab;
  const [calendarOpen, setCalendarOpen] = useState(false);
  const qadaSection = useRef(null);
  const wiridDialog = useRef(null);
  const openWirid = () => wiridDialog.current.showModal();
  const tracker = useTracker();
  const { daily, setDaily, selectedDate, selectDate, history, saveError } = tracker;

  function openQada() {
    setCalendarOpen(false);
    changeTab('Solat');
    requestAnimationFrame(() => {
      qadaSection.current?.focus({ preventScroll: true });
      qadaSection.current?.scrollIntoView({ block: 'start' });
    });
  }

  function openCalendar(date) {
    selectDate(date);
    setActiveTab('Solat');
    setCalendarOpen(true);
    window.scrollTo(0, 0);
  }

  function changeTab(label) {
    setActiveTab(label);
    window.scrollTo(0, 0);
  }

  const updatePrayer = (name, checked) => {
    setDaily((current) => ({
      ...current,
      prayers: { ...current.prayers, [name]: checked },
    }));
  };

  const updateQada = (name, count) => {
    setDaily((current) => ({
      ...current,
      qada: { ...current.qada, [name]: qadaCount(count) },
    }));
  };

  const updateFasting = (field, value) => {
    setDaily((current) => ({
      ...current,
      fasting: { ...current.fasting, [field]: value },
    }));
  };

  const addDhikr = () => {
    setDaily((current) => ({
      ...current,
      dhikr: { ...current.dhikr, count: Number(current.dhikr.count) + 1 },
    }));
  };

  const resetDhikr = () => {
    setDaily((current) => ({
      ...current,
      dhikr: { ...current.dhikr, count: 0 },
    }));
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">✦</div>
          <div>
            <h1>Ibadah Tracker</h1>
            <p>Catatan amalan harian</p>
          </div>
        </div>

        <nav className="nav-list" aria-label="Navigasi utama">
          {navItems.map(([label, Icon]) => (
            <button
              className={`nav-item ${currentMenu === label ? 'active' : ''}`}
              key={label}
              aria-current={currentMenu === label ? 'page' : undefined}
              onClick={() => changeTab(label)}
            >
              <span><Icon /></span>{label}
            </button>
          ))}
        </nav>

        <div className="sidebar-note">
          <strong>Rekod peribadi</strong>
          <p>Rekod amalan disimpan dalam pelayar pada peranti ini.</p>
        </div>
      </aside>

      <main className="main-content">
        {activeTab !== 'Utama' && (
          <header className={`topbar ${currentMenu === 'Solat' ? 'solat-header' : ''}`}>
            <div>
              <p className="eyebrow">{showGuide ? 'Mazhab Syafii' : activeTab === 'Al-Quran' ? 'Rekod bacaan' : activeTab === 'Solat' ? 'Ibadah Tracker' : 'Selamat datang'}</p>
              <h2>{activeTab}</h2>
            </div>
            {showGuide ? (
              <button type="button" className="calendar-toggle" onClick={() => changeTab('Solat')}>
                Rekod solat
              </button>
            ) : activeTab === 'Solat' ? (
              <div className="prayer-tools">
                <GuideButton onClick={() => changeTab('Kaifiat Solat')} />
                <button
                  type="button"
                  className="calendar-toggle"
                  aria-label={calendarOpen ? 'Tutup kalendar' : 'Kalendar'}
                  aria-expanded={calendarOpen}
                  aria-controls="prayer-calendar"
                  onClick={() => setCalendarOpen(!calendarOpen)}
                >
                  <CalendarIcon /> <span>{calendarOpen ? 'Tutup kalendar' : 'Kalendar'}</span>
                </button>
              </div>
            ) : (
              <label className="date-picker">
                <span>Tarikh</span>
                <input
                  type="date"
                  aria-label="Tarikh rekod"
                  value={selectedDate}
                  max={history.today}
                  onChange={(event) => selectDate(event.target.value)}
                />
              </label>
            )}
          </header>
        )}

        {saveError && (
          <p className="storage-warning" role="alert">Rekod mungkin gagal disimpan pada peranti ini.</p>
        )}

        {activeTab === 'Utama' && (
          <Home tracker={tracker} updatePrayer={updatePrayer} openCalendar={openCalendar}
            openQada={openQada} openWirid={openWirid} changeTab={changeTab} />
        )}

        {showGuide && <PrayerGuide openWirid={openWirid} />}
        {activeTab === 'Solat' && (
          <PrayerSection
            tracker={tracker}
            qadaSection={qadaSection}
            openQada={openQada}
            calendarOpen={calendarOpen}
            setCalendarOpen={setCalendarOpen}
            updatePrayer={updatePrayer}
            updateQada={updateQada}
          >
            <WiridButton onClick={openWirid} />
          </PrayerSection>
        )}

        {activeTab === 'Puasa' && (
          <FastingSection fasting={daily.fasting} updateFasting={updateFasting} />
        )}

        {activeTab === 'Al-Quran' && (
          <QuranSection key={selectedDate} tracker={tracker} />
        )}

        {activeTab === 'Zikir' && (
          <DhikrSection dhikr={daily.dhikr} setDaily={setDaily} addDhikr={addDhikr} resetDhikr={resetDhikr}
            openWirid={openWirid} />
        )}
      </main>

      <WiridReader dialogRef={wiridDialog} />
      <nav className="mobile-nav" aria-label="Navigasi telefon">
        {navItems.map(([label, Icon]) => (
          <button
            className={`mobile-nav-item ${currentMenu === label ? 'active' : ''}`}
            key={label}
            aria-current={currentMenu === label ? 'page' : undefined}
            onClick={() => changeTab(label)}
          >
            <span><Icon /></span>
            <small>{label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}

function FastingSection({ fasting, updateFasting }) {
  return (
    <section className="panel form-panel">
      <p className="eyebrow">Rekod harian</p>
      <h3>Rekod puasa</h3>
      <p className="panel-description">Pilih jenis puasa untuk tarikh yang dipilih.</p>
      <label>
        Jenis puasa
        <select value={fasting.type} onChange={(event) => updateFasting('type', event.target.value)}>
          <option>Tidak berpuasa</option>
          <option>Ramadan</option>
          <option>Puasa sunat</option>
          <option>Puasa qada</option>
        </select>
      </label>
      <label className="check-row">
        <input type="checkbox" checked={fasting.completed} onChange={(event) => updateFasting('completed', event.target.checked)} />
        <span>Puasa selesai direkodkan</span>
      </label>
    </section>
  );
}

function DhikrSection({ dhikr, setDaily, addDhikr, resetDhikr, openWirid }) {
  const percentage = dhikr.target ? Math.min(100, Math.round((dhikr.count / dhikr.target) * 100)) : 0;

  return (
    <section className="panel form-panel">
      <p className="eyebrow">Rekod bacaan</p>
      <h3>Zikir</h3>
      <WiridButton onClick={openWirid} />
      <label>
        Jenis zikir
        <input
          value={dhikr.name}
          onChange={(event) => setDaily((current) => ({ ...current, dhikr: { ...current.dhikr, name: event.target.value } }))}
          placeholder="Contoh: Istighfar"
        />
      </label>
      <label>
        Sasaran bacaan
        <input
          type="number"
          min="1"
          value={dhikr.target}
          onChange={(event) => setDaily((current) => ({ ...current, dhikr: { ...current.dhikr, target: Number(event.target.value) } }))}
        />
      </label>
      <div className="counter-box">
        <div>
          <span className="counter-label">Jumlah sekarang</span>
          <strong>{dhikr.count} / {dhikr.target}</strong>
        </div>
        <div className="counter-actions">
          <button className="secondary-button" onClick={resetDhikr}>Reset</button>
          <button className="primary-button" onClick={addDhikr}>+1 Zikir</button>
        </div>
      </div>
      <div className="progress-bar"><span style={{ width: `${percentage}%` }} /></div>
      <p className="progress-text">{percentage}% daripada sasaran telah dicapai.</p>
    </section>
  );
}

export default App;
