import { useEffect, useRef, useState } from 'react';
import { ChevronIcon } from '../AppIcons.jsx';
import { readings } from './readings.js';
import { favoritesKey, findReadings, groups, readFavorites } from './collection.js';
import { Arch, Icon } from './DoaIcons.jsx';
import './doa.css';

function SaveButton({ item, saved, toggle }) {
  return (
    <button className="doa-save" type="button" aria-pressed={saved}
      aria-label={(saved ? 'Keluarkan daripada simpanan ' : 'Simpan ') + item.title} onClick={() => toggle(item.id)}>
      <Icon name="bookmark" filled={saved} />
    </button>
  );
}

function Reading({ item, saved, toggle, close }) {
  const dialog = useRef(null);
  const [rumi, setRumi] = useState(true);
  const [large, setLarge] = useState(false);
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="doa-reader" aria-labelledby="doa-title" onClose={close}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="doa-paper">
        <header>
          <div>
            <p>{item.group}</p>
            <h3 id="doa-title">{item.title}</h3>
          </div>
          <SaveButton item={item} saved={saved} toggle={toggle} />
          <button type="button" className="doa-close" aria-label="Tutup bacaan" onClick={() => dialog.current.close()}>
            <Icon name="close" />
          </button>
        </header>
        <div className="doa-scroll" tabIndex={0} role="region" aria-label="Bacaan dan maksud">
          <div className="doa-tools">
            <button type="button" aria-pressed={rumi} onClick={() => setRumi(!rumi)}>Rumi</button>
            <button type="button" aria-pressed={large} aria-label="Besarkan tulisan Arab"
              onClick={() => setLarge(!large)}>Arab A+</button>
          </div>
          <div className={'doa-ar' + (large ? ' enlarged' : '')} dir="rtl" lang="ar">
            {item.ar.split(' ۝ ').map(line => <p key={line}>{line}</p>)}
          </div>
          {rumi && <p className="doa-rumi">{item.rumi}</p>}
          <h4>Maksud</h4>
          <p className="doa-meaning">{item.ms}</p>
          <footer>
            <h4>Rujukan</h4>
            {[item.source, item.related].filter(Boolean).map(ref => (
              <a key={ref.url} href={ref.url} target="_blank" rel="noreferrer">{ref.label}<Icon name="link" /></a>
            ))}
          </footer>
        </div>
      </div>
    </dialog>
  );
}

export default function DoaSection() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(readFavorites);
  const [savedOnly, setSavedOnly] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const results = findReadings(query, group, savedOnly ? favorites : null);
  const featured = !savedOnly && !query.trim() && group === 'Semua' && results.find(item => item.id === 'yasin-9');

  function toggle(id) {
    const next = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id];
    setFavorites(next);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }

  function reset(onlySaved = false) {
    setSavedOnly(onlySaved);
    setQuery('');
    setGroup('Semua');
  }

  return (
    <section className="doa-page" aria-labelledby="doa-heading">
      <header className="topbar">
        <div>
          <p className="eyebrow">{readings.length} bacaan</p>
          <h2 id="doa-heading">Doa Harian</h2>
        </div>
        <button className="doa-filter" type="button" aria-pressed={savedOnly} onClick={() => reset(!savedOnly)}>
          <Icon name="bookmark" filled={savedOnly} />Disimpan{favorites.length > 0 && <span>{favorites.length}</span>}
        </button>
      </header>
      <label className="doa-search">
        <Icon name="search" />
        <input type="search" aria-label="Cari doa atau ayat" autoComplete="off" placeholder="Cari doa atau ayat"
          value={query} onChange={event => { setQuery(event.target.value); setGroup('Semua'); }} />
      </label>
      {featured && (
        <button type="button" className="doa-feature" onClick={() => setSelected(featured)}>
          <Arch />
          <span>Ayat pilihan</span>
          <strong>{featured.title}</strong>
          <span>{featured.source.label}<ChevronIcon /></span>
        </button>
      )}
      <div className="doa-groups" role="group" aria-label="Kategori doa">
        {groups.map(label => (
          <button key={label} type="button" aria-pressed={group === label}
            onClick={() => setGroup(label)}>{label}</button>
        ))}
      </div>
      {saveError && <p role="alert">Senarai simpanan hanya tersedia untuk sesi ini.</p>}
      {results.length ? (
        <ul className="doa-list">
          {results.filter(item => item !== featured).map(item => (
            <li key={item.id}>
              <button type="button" className="doa-item" aria-label={item.title} onClick={() => setSelected(item)}>
                <span className="doa-symbol" data-group={item.group}><Icon name={item.icon} /></span>
                <span>{item.title}<small>{item.source.label}</small></span>
              </button>
              <SaveButton item={item} saved={favorites.includes(item.id)} toggle={toggle} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="doa-empty">
          <p role="status">{savedOnly && !favorites.length
            ? 'Tekan ikon penanda pada bacaan untuk menyimpannya di sini.'
            : 'Tiada bacaan sepadan. Cuba kata lain atau tukar kategori.'}</p>
          <button type="button" onClick={() => reset()}>Lihat semua bacaan</button>
        </div>
      )}
      {selected && <Reading item={selected} saved={favorites.includes(selected.id)}
        toggle={toggle} close={() => setSelected(null)} />}
    </section>
  );
}
