import { useState } from 'react';
import { getCount } from '../zikir/counts.js';
import { akuIslamUrl, muftiUrl, sequences } from './readings.js';
import { newSession, getReading, wiridStep } from './session.js';
import { Beads } from '../AppIcons.jsx';
import './wirid.css';

export function WiridButton({ onClick, subtitle = 'Wirid pendek atau panjang' }) {
  return (
    <button type="button" className="wirid-entry" aria-haspopup="dialog" aria-controls="wirid"
      onClick={onClick}>
      <span className="wirid-icon"><Beads /></span>
      <span><strong>Wirid &amp; Doa Selepas Solat</strong><small>{subtitle}</small></span>
      <span aria-hidden="true">›</span>
    </button>
  );
}

function Counter({ name, count, limit, onChange }) {
  const done = count === limit;
  return (
    <div className="wirid-counter" role="group" aria-label={'Kaunter ' + name}>
      <button type="button" aria-label={'Tolak satu ' + name} disabled={!count} onClick={() => onChange(-1)}>−</button>
      <output aria-label={name} aria-live="polite">{count} <span>/ {limit}</span></output>
      <button type="button" aria-label={done ? name + ' selesai' : 'Tambah satu ' + name}
        disabled={done} onClick={() => onChange(1)}>{done ? '✓ Selesai' : '+1'}</button>
    </div>
  );
}

function Passage({ line, options, limit, count, onChange, daily, day, saveError }) {
  return (
    <div className="wirid-passage">
      {line.label && (
        <div className="wirid-label">
          <strong>{line.label}</strong>
          {limit && <span>{limit} kali</span>}
        </div>
      )}
      <p lang="ar" dir="rtl">{line.ar}</p>
      {options.rumi && <p className="wirid-rumi">{line.rumi}</p>}
      {options.meaning && <p className="wirid-meaning">{line.ms}</p>}
      {limit && <Counter name={line.label} count={count} limit={limit} onChange={onChange} />}
      {limit && daily && <p className="wirid-daily">
        {saveError ? 'Semak rekod Zikir. Kiraan mungkin belum disimpan.' :
          <>Zikir {day} · {line.label} <strong>{daily.manual + daily.wirid} kali</strong></>}
      </p>}
    </div>
  );
}

function ReadingOptions({ options, setOptions }) {
  return (
    <div className="wirid-options" role="group" aria-label="Paparan bacaan">
      {[['rumi', 'Rumi'], ['meaning', 'Maksud'], ['large', 'Arab A+']].map(([key, text]) => (
        <button type="button" key={key} aria-pressed={options[key]}
          aria-label={key === 'large' ? 'Besarkan tulisan Arab' : text}
          onClick={() => setOptions(old => ({ ...old, [key]: !old[key] }))}>
          {options[key] && <span aria-hidden="true">✓ </span>}{text}
        </button>
      ))}
    </div>
  );
}

function Sources({ entry, mode }) {
  return (
    <details className="wirid-sources">
      <summary>Rujukan bacaan</summary>
      {(mode === 'panjang' || entry.id === 'doa' || entry.id === 'istighfar') &&
        <a href={akuIslamUrl} target="_blank" rel="noreferrer">
          AkuIslam · {entry.id === 'doa' ? 'Doa Selepas Solat Pertama' : 'Wirid dan doa selepas solat'} ↗
        </a>}
      {entry.ref && <a href={'https://quran.com/' + entry.ref.replace(':', '/')} target="_blank" rel="noreferrer">
        Al-Quran · {entry.ref}{entry.ref === '3:19' && ' (petikan awal)'} ↗
      </a>}
      {entry.id !== 'doa' && <a href={muftiUrl} target="_blank" rel="noreferrer">
        Mufti Wilayah Persekutuan · Zikir selepas solat ↗
      </a>}
    </details>
  );
}

export function WiridContent({ state, dispatch, onClose, dhikr, day, saveError }) {
  const [options, setOptions] = useState({ rumi: true, meaning: true, large: false });
  const [confirmReset, setConfirmReset] = useState(false);
  const { mode, praying } = state;
  const { entry, index, total, last, counts, repetitions } = getReading(state);
  const current = praying ? 'doa' : mode;

  function navigate(type, value) {
    setConfirmReset(false);
    dispatch({ type, value });
  }

  function next() {
    if (praying) {
      navigate('restart');
      onClose();
    } else {
      navigate('next');
    }
  }

  return (
    <div className={'wirid-body' + (options.large ? ' wirid-large' : '')}>
      <header className="wirid-head">
        <div className="wirid-heading">
          <div><p>Selepas solat</p><h2 id="wirid-title">Wirid &amp; Doa</h2></div>
          <button type="button" className="wirid-close" onClick={onClose} aria-label="Tutup wirid">×</button>
        </div>
        <div className="wirid-tabs" role="group" aria-label="Pilih bacaan">
          {[['pendek', 'Wirid pendek'], ['panjang', 'Wirid panjang'], ['doa', 'Doa']].map(([key, text]) =>
            <button type="button" key={key} aria-pressed={current === key}
              onClick={() => navigate('select', key)}>{text}</button>)}
        </div>
      </header>

      <div className="wirid-scroll" key={current + index} tabIndex={0} role="region" aria-label={entry.title}>
        {!praying && (
          <div className="wirid-position">
            <label>
              <span>Langkah {index + 1} daripada {total}</span><strong>Pilih langkah ⌄</strong>
              <select aria-label="Pilih langkah" value={index} onChange={e => navigate('jump', Number(e.target.value))}>
                {sequences[mode].map((step, i) => <option key={step.id} value={i}>{i + 1}. {step.title}</option>)}
              </select>
            </label>
            <progress value={index + 1} max={total} aria-label="Kemajuan wirid" />
          </div>
        )}
        <h3 aria-live="polite">{entry.title}</h3>
        {praying && <p className="wirid-caption">Doa pertama daripada AkuIslam untuk kedua-dua versi wirid.</p>}
        {entry.ref === '2:255' && <p className="wirid-caption">Surah Al-Baqarah · Ayat 255</p>}
        {entry.note && <p className="wirid-caption">{entry.note}</p>}
        {entry.targets && (
          <div className="wirid-options" role="group" aria-label="Bilangan bacaan">
            {entry.targets.map(n => <button type="button" key={n} aria-pressed={repetitions === n}
              onClick={() => dispatch({ type: 'target', value: n })}>{n} kali</button>)}
          </div>
        )}
        <ReadingOptions options={options} setOptions={setOptions} />
        {entry.lines.map((line, i) => (
          <Passage key={i} line={line} options={options} count={counts[line.label] ?? 0}
            limit={entry.targets ? repetitions : line.count}
            daily={line.count && dhikr && getCount(dhikr, line.label)} day={day} saveError={saveError}
            onChange={by => dispatch({ type: 'count', line: i, by })} />
        ))}
        {entry.imam && <details className="wirid-sources">
          <summary>Bacaan untuk imam</summary><Passage line={entry.imam} options={options} />
        </details>}
        {praying && <p className="wirid-caption">Selepas ini, boleh teruskan dengan doa peribadi anda.</p>}
        <Sources entry={entry} mode={mode} />
        {!praying && (
          <div className="wirid-reset">
            {confirmReset ? <>
              <p>Mulakan wirid {mode} dari awal? Rekod Zikir harian kekal.</p>
              <button type="button" onClick={() => setConfirmReset(false)}>Batal</button>
              <button type="button" onClick={() => navigate('restart')}>Ya, mula semula</button>
            </> : <button type="button" onClick={() => setConfirmReset(true)}>Mula semula</button>}
          </div>
        )}
      </div>

      <footer className="wirid-footer">
        <button type="button" onClick={() => navigate('back')} disabled={!praying && index === 0}>
          {praying ? 'Ke wirid' : 'Sebelumnya'}
        </button>
        <button type="button" onClick={next}>{praying ? 'Selesai' : last ? 'Baca doa' : 'Seterusnya'}</button>
      </footer>
    </div>
  );
}

function WiridSession({ record, ...props }) {
  const [state, setState] = useState(newSession);

  function dispatch(action) {
    const { next, change } = wiridStep(state, action);
    setState(next);
    // Write once in the event handler, outside React reducers and effects.
    if (change) record(change);
  }

  return <WiridContent {...props} state={state} dispatch={dispatch} />;
}

const dateFormat = new Intl.DateTimeFormat('ms-MY', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function WiridReader({ dialogRef, tracker, record }) {
  const { selectedDate, history, daily, saveError } = tracker;
  const day = selectedDate === history.today ? 'hari ini' : dateFormat.format(new Date(selectedDate));
  return (
    <dialog id="wirid" className="wirid-dialog" ref={dialogRef} aria-labelledby="wirid-title">
      <WiridSession key={selectedDate} record={record} dhikr={daily.dhikr} day={day} saveError={saveError}
        onClose={() => dialogRef.current.close()} />
    </dialog>
  );
}
