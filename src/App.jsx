import { useRef, useState } from 'react';
import useTracker from './useTracker.js';
import { qadaCount } from './lib/prayers.js';
import PrayerSection, { CalendarIcon } from './PrayerSection.jsx';
import { HomeIcon, MosqueIcon, BookIcon, DuaIcon, Beads } from './AppIcons.jsx';
import Home from './home/Home.jsx';
import DoaSection from './doa/DoaSection.jsx';
import PrayerGuide, { GuideButton } from './guide/PrayerGuide.jsx';
import WiridReader, { WiridButton } from './wirid/Wirid.jsx';
import QuranSection from './quran/QuranSection.jsx';
import DhikrSection from './zikir/DhikrSection.jsx';
import { updateDhikr } from './zikir/counts.js';

const navItems = [
  ['Utama', HomeIcon],
  ['Solat', MosqueIcon],
  ['Doa Harian', DuaIcon],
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

  function recordDhikr(action) {
    setDaily(current => ({ ...current, dhikr: updateDhikr(current.dhikr, action) }));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <img className="brand-mark" src="./apple-touch-icon.png?v=2" width="42" height="42" alt="" />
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
        {activeTab !== 'Utama' && activeTab !== 'Doa Harian' && (
          <header className={`topbar ${currentMenu === 'Solat' ? 'solat-header' : ''}`}>
            <div>
              <p className="eyebrow">{showGuide ? 'Mazhab Syafii' : activeTab === 'Solat' ? 'Ibadah Tracker' : 'Rekod bacaan'}</p>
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

        {activeTab === 'Doa Harian' && <DoaSection />}

        {activeTab === 'Al-Quran' && (
          <QuranSection key={selectedDate} tracker={tracker} />
        )}

        {activeTab === 'Zikir' && (
          <DhikrSection key={selectedDate} dhikr={daily.dhikr} record={recordDhikr} openWirid={openWirid} />
        )}
      </main>

      <WiridReader dialogRef={wiridDialog} tracker={tracker} record={recordDhikr} />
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

export default App;
