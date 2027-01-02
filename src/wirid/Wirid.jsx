import { useEffect, useRef, useState } from 'react';
import { getCount } from '../zikir/counts.js';
import { akuIslamUrl, muftiUrl, sequences } from './readings.js';
import { newSession, getReading, wiridStep } from './session.js';
import { Beads, BookIcon, ChevronIcon, TickIcon } from '../AppIcons.jsx';
import './wirid.css';

export function WiridButton({ onClick, subtitle = 'Wirid pendek atau panjang' }) {
  return (
    <button type="button" className="wirid-entry" aria-haspopup="dialog" aria-controls="wirid" onClick={onClick}>
      <span className="wirid-icon"><Beads /></span>
      <span><strong>Wirid &amp; Doa Selepas Solat</strong><small>{subtitle}</small></span>
      <ChevronIcon />
    </button>
  );
}

function Icon({ name }) {
  const paths = {
    close: 'M6 6l12 12M18 6 6 18',
    list: 'M4 6h.5M4 12h.5M4 18h.5M9 6h11M9 12h11M9 18h11',
    restart: 'M4 4v6h6M4.5 10a8 8 0 1 1 .4 5',
    minus: 'M5 12h14',
    next: 'M4 12h16m-7-7 7 7-7 7',
    tap: 'M4.5 10a5.5 5.5 0 1 1 10.7-1.8M10 14V8a1.6 1.6 0 0 0-3.2 0v7.2l-1.7-1.8a1.65 1.65 0 0 0-2.5 2.1l4.7 5.7q.6.8 1.8.8h8.4q1 0 1.4-1l1.2-5.7a3 3 0 0 0-2.2-3.3L10 10.7',
  };
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.85" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

function ReaderHeader({ current, onSelect, options, setOptions, onClose }) {
  const [showTools, setShowTools] = useState(false);
  return (
    <header className="wirid-head">
      <div className="wirid-heading">
        <div><p>Selepas solat</p><h2 id="wirid-title">Wirid &amp; Doa</h2></div>
        <button type="button" className="wirid-type" aria-label="Tetapan bacaan" aria-controls="wirid-settings"
          aria-expanded={showTools} onClick={() => setShowTools(open => !open)}>Aa</button>
        <button type="button" aria-label="Tutup wirid" onClick={onClose}><Icon name="close" /></button>
      </div>
      <div className="wirid-tabs" role="group" aria-label="Pilih bacaan">
        {[['pendek', 'Wirid pendek'], ['panjang', 'Wirid panjang'], ['doa', 'Doa']].map(([key, text]) =>
          <button type="button" key={key} aria-pressed={current === key}
            onClick={() => { setShowTools(false); onSelect(key); }}>{text}</button>)}
      </div>
      <div id="wirid-settings" hidden={!showTools} className="wirid-options" role="group" aria-label="Paparan bacaan">
        {[['rumi', 'Rumi'], ['meaning', 'Maksud'], ['large', 'Arab A+']].map(([key, text]) => (
          <button type="button" key={key} aria-pressed={options[key]}
            aria-label={key === 'large' ? 'Besarkan tulisan Arab' : text}
            onClick={() => setOptions(old => ({ ...old, [key]: !old[key] }))}>
            {options[key] && <TickIcon />}{text}
          </button>
        ))}
      </div>
    </header>
  );
}

function Position({ praying, mode, entry, index, total, onJump }) {
  return (
    <div className="wirid-position">
      <label>
        <Icon name="list" />{praying ? 'Pilih bahagian' : `Langkah ${index + 1} / ${total}`}<ChevronIcon />
        <select aria-label={praying ? 'Pilih bahagian doa' : 'Pilih langkah'} value={praying ? '' : index}
          onChange={event => onJump(Number(event.target.value))}>
          {praying && <option disabled value="">Pilih bahagian</option>}
          {(praying ? entry.lines : sequences[mode]).map((item, i) =>
            <option key={i} value={i}>{i + 1}. {praying ? item.label : item.title}</option>)}
        </select>
      </label>
      {praying ? <span>{entry.lines.length} bahagian</span> : (
        <div className="wirid-track" role="progressbar" aria-label="Kemajuan wirid"
          aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1}>
          {sequences[mode].map((step, i) => <i key={step.id} className={i <= index ? 'reached' : ''} />)}
        </div>
      )}
    </div>
  );
}

function Counter({ line, count, limit, onChange, dhikr, day, saveError }) {
  const done = count === limit;
  const name = line.label;
  const daily = dhikr && getCount(dhikr, name);
  return (
    <div className="wirid-dock" role="group" aria-label={'Kaunter ' + name}>
      <div className="wirid-counter">
        <button type="button" aria-label={'Tolak satu ' + name} disabled={!count} onClick={() => onChange(-1)}>
          <Icon name="minus" />
        </button>
        <output aria-label={name} aria-live="polite" aria-atomic="true">
          {count} <span>/ {limit}</span>
          <i aria-hidden="true" style={{ '--filled': (count / limit * 100) + '%' }} />
        </output>
        <button type="button" aria-label={done ? name + ' selesai' : 'Tambah satu ' + name}
          disabled={done} onClick={() => onChange(1)}>
          {done ? <><TickIcon />Selesai</> : <><Icon name="tap" />+1</>}
        </button>
      </div>
      {daily && <p className="wirid-daily">
        {saveError ? <span role="alert">Semak rekod Zikir. Kiraan mungkin belum disimpan.</span> :
          <><Beads />Zikir {day} · {name} <strong>{daily.manual + daily.wirid} kali</strong></>}
      </p>}
    </div>
  );
}

function Passage({ line, options, number }) {
  return (
    <div className="wirid-passage">
      {number && <h4 tabIndex={-1}><span>{number}</span>{line.label}</h4>}
      <p lang="ar" dir="rtl">{line.ar}</p>
      {options.rumi && <p className="wirid-rumi">{line.rumi}</p>}
      {options.meaning && <p className="wirid-meaning"><span>Maksud</span>{line.ms}</p>}
    </div>
  );
}

function Sources({ entry, mode }) {
  return (
    <details className="wirid-sources" onToggle={({ currentTarget }) => {
      if (currentTarget.open) currentTarget.scrollIntoView({ block: 'nearest' });
    }}>
      <summary><BookIcon />Rujukan bacaan<ChevronIcon /></summary>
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

function Reset({ mode, onReset }) {
  const [asked, setAsked] = useState(false);
  const cancel = useRef(null);
  useEffect(() => {
    if (!asked) return;
    cancel.current.focus({ preventScroll: true });
    cancel.current.parentElement.scrollIntoView({ block: 'nearest' });
  }, [asked]);
  if (!asked) return <button type="button" className="wirid-reset" onClick={() => setAsked(true)}>
    <Icon name="restart" />Mula semula
  </button>;
  return (
    <div className="wirid-confirm">
      <p>Mulakan wirid {mode} dari awal? Rekod Zikir harian kekal.</p>
      <button type="button" ref={cancel} onClick={() => setAsked(false)}>Batal</button>
      <button type="button" onClick={() => { setAsked(false); onReset(); }}>Ya, mula semula</button>
    </div>
  );
}

export function WiridContent({ state, dispatch, onClose, dhikr, day, saveError }) {
  const [options, setOptions] = useState({ rumi: true, meaning: true, large: false });
  const scroll = useRef(null);
  const { mode, praying } = state;
  const { entry, index, total, last, counts, repetitions, part } = getReading(state);
  const current = praying ? 'doa' : mode;
  const grouped = entry.id === 'zikir';
  const active = grouped ? part : 0;
  const line = entry.lines[active];

  function jump(value) {
    if (!praying) return dispatch({ type: 'jump', value });
    const heading = scroll.current.querySelectorAll('h4')[value];
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'start' });
  }

  function move(type) {
    if (praying && type === 'next') {
      dispatch({ type: 'restart' });
      onClose();
    } else {
      scroll.current.scrollTop = 0;
      dispatch({ type, byPart: true });
    }
  }

  return (
    <div className={'wirid-body' + (options.large ? ' wirid-large' : '')}>
      <ReaderHeader current={current} options={options} setOptions={setOptions}
        onSelect={value => dispatch({ type: 'select', value })} onClose={onClose} />
      <Position praying={praying} mode={mode} entry={entry} index={index} total={total} onJump={jump} />

      <div className="wirid-scroll" ref={scroll} key={current + index}
        tabIndex={0} role="region" aria-label={entry.title}>
        {grouped && <div className="wirid-parts" role="group" aria-label={entry.title}>
          {entry.lines.map((item, i) => (
            <button type="button" key={item.label} aria-pressed={active === i}
              onClick={() => dispatch({ type: 'part', value: i })}>
              {item.label}<small>{counts[item.label] ?? 0} / {item.count}</small>
            </button>
          ))}
        </div>}
        <article className="wirid-reading">
          <h3 aria-live="polite">{grouped ? line.label : entry.title}</h3>
          {entry.ref === '2:255' && <p className="wirid-caption">Surah Al-Baqarah · Ayat 255</p>}
          {entry.targets && (
            <div className="wirid-targets" role="group" aria-label="Bilangan bacaan">
              {entry.targets.map(n => <button type="button" key={n} aria-pressed={repetitions === n}
                onClick={() => dispatch({ type: 'target', value: n })}>{n} kali</button>)}
            </div>
          )}
          {(grouped ? [line] : entry.lines).map((item, i) =>
            <Passage key={i} line={item} options={options} number={praying ? i + 1 : null} />)}
          {entry.note && <p className="wirid-caption">{entry.note}</p>}
          {entry.imam && <details className="wirid-sources">
            <summary>Bacaan untuk imam<ChevronIcon /></summary><Passage line={entry.imam} options={options} />
          </details>}
          {praying && <p className="wirid-caption">Teruskan dengan doa peribadi anda.</p>}
        </article>
        <div className="wirid-extras" key={active}>
          <Sources entry={entry} mode={mode} />
          {!praying && <Reset mode={mode} onReset={() => {
            dispatch({ type: 'restart' });
            scroll.current.scrollTop = 0;
          }} />}
        </div>
      </div>

      <footer className="wirid-footer">
        {line.count && <Counter line={line} count={counts[line.label] ?? 0}
          limit={entry.targets ? repetitions : line.count} day={day} dhikr={dhikr} saveError={saveError}
          onChange={by => dispatch({ type: 'count', line: active, by })} />}
        <div className="wirid-nav">
          <button type="button" onClick={() => move('back')} disabled={!praying && index === 0}>
            <Icon name="next" />{praying ? 'Ke wirid' : 'Sebelumnya'}
          </button>
          <button type="button" onClick={() => move('next')}>
            {praying ? 'Selesai' : last ? 'Baca doa' : grouped && entry.lines[active + 1] ? entry.lines[active + 1].label : 'Seterusnya'}
            {praying ? <TickIcon /> : <Icon name="next" />}
          </button>
        </div>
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
