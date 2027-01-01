import { useRef, useState } from 'react';
import { byCode, findZones, states, zoneDirectory } from './zones.js';
import { locateZone, mapCredit } from './location.js';

export function Pin({ locate = false }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {locate ? <>
        <circle cx="12" cy="12" r="7.4" /><circle cx="12" cy="12" r="2.4" />
        <path d="M12 1v3.5M1 12h3.5M12 23v-3.5M23 12h-3.5" />
      </> : <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.7" />
      </>}
    </svg>
  );
}

export default function ZonePicker({ zone, onSelect }) {
  const dialog = useRef(null);
  const request = useRef(0);
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [state, setState] = useState('');
  const [gps, setGps] = useState({});
  const results = visible ? findZones(query, state) : [];
  const match = byCode.get(gps.code);

  async function detect() {
    const id = ++request.current;
    setGps({ loading: true });
    try {
      const found = await locateZone();
      if (request.current === id) setGps(found);
    } catch (error) {
      if (request.current === id) setGps({ error: error.message });
    }
  }

  function open(auto) {
    setQuery('');
    setState('');
    setGps({});
    setVisible(true);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    if (auto) detect();
  }

  function choose(code) {
    request.current++;
    onSelect(code);
    dialog.current.close();
  }

  return (
    <>
      {zone ? (
        <button type="button" className="zone-switch" onClick={() => open(false)} aria-haspopup="dialog"
          aria-label={'Tukar kawasan, ' + states[zone.state] + ' ' + zone.code + ', ' + zone.areas}>
          <Pin /><strong>{states[zone.state]} · {zone.code}</strong>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : (
        <div className="time-choices">
          <button type="button" onClick={() => open(true)} aria-haspopup="dialog"><Pin locate />Guna lokasi</button>
          <button type="button" onClick={() => open(false)} aria-haspopup="dialog"><Pin />Pilih kawasan</button>
        </div>
      )}

      <dialog ref={dialog} className="zone-picker" aria-labelledby="picker-title"
        onClose={() => { request.current++; setVisible(false); setGps({}); }}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="zone-picker-body">
          <div className="zone-picker-head">
            <div><p className="eyebrow">Waktu solat</p><h3 id="picker-title">Pilih kawasan</h3></div>
            <button type="button" className="zone-close" aria-label="Tutup" onClick={() => dialog.current.close()}>×</button>
          </div>
          {zone && <div className="zone-selected">
            <strong>{states[zone.state]} · {zone.code}</strong>
            <p>{zone.areas}</p>
          </div>}
          <button type="button" className="zone-action" onClick={detect} disabled={gps.loading}>
            <Pin locate />{gps.loading ? 'Mengesan lokasi…' : 'Guna lokasi semasa'}
          </button>
          <p className="zone-info">Lokasi dipadankan pada peranti. Hanya kod zon disimpan.</p>
          {gps.error && <p className="zone-error" role="alert">{gps.error}</p>}
          {match && (
            <div className="zone-match" role="status">
              <strong>{gps.district} · {match.code}</strong>
              <p>{match.areas}</p>
              <p>Semak zon jika anda di sempadan daerah, pulau atau tanah tinggi.</p>
              <button type="button" className="zone-action" onClick={() => choose(match.code)}>Guna zon ini</button>
            </div>
          )}
          <div className="zone-filter">
            <label htmlFor="zone-search">Cari kawasan atau kod zon</label>
            <input id="zone-search" type="search" placeholder="Tangkak, Jasin, WLY01…"
              autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} />
            <select aria-label="Tapis mengikut negeri" value={state} onChange={event => setState(event.target.value)}>
              <option value="">Semua negeri</option>
              {Object.entries(states).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
            </select>
          </div>
          <div className="zone-results">
            {results.length === 0 && <p role="status">Tiada padanan. Cuba nama daerah atau pilih semua negeri.</p>}
            {results.map(item => (
              <button key={item.code} type="button" onClick={() => choose(item.code)}
                aria-pressed={item.code === zone?.code} className="zone-option">
                <span>{states[item.state]} <b>{item.code}</b>{item.code === zone?.code && ' ✓'}</span>
                {item.areas}
              </button>
            ))}
          </div>
          <p className="zone-info zone-credit">
            <a href={zoneDirectory} target="_blank" rel="noreferrer">Kod zon JAKIM</a>
            {' · '}Peta <a href={mapCredit} target="_blank" rel="noreferrer">mptwaktusolat/jakim.geojson</a>
            {' · '}<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
          </p>
        </div>
      </dialog>
    </>
  );
}
