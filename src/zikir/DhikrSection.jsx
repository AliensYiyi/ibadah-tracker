import { useRef, useState } from 'react';
import { ChevronIcon, TickIcon } from '../AppIcons.jsx';
import { WiridButton } from '../wirid/Wirid.jsx';
import { nameFor, positiveAmount, zikirList } from './counts.js';
import './zikir.css';

const fmt = value => value.toLocaleString('en-MY');

function NumberForm({ label, submit, initial = '', onSave, onCancel }) {
  const [input, setInput] = useState(String(initial));
  const number = positiveAmount(input);
  const invalid = input !== '' && !number;

  function save(event) {
    event.preventDefault();
    if (!number) return;
    onSave(number);
    setInput('');
    event.currentTarget.elements.amount.blur();
  }

  return (
    <form className="zk-form" onSubmit={save}>
      <input name="amount" type="text" inputMode="numeric" enterKeyHint="done" autoComplete="off"
        aria-label={label} placeholder={label} value={input} onChange={event => setInput(event.target.value)}
        aria-invalid={invalid} />
      {onCancel && <button type="button" onClick={onCancel}>Batal</button>}
      <button type="submit" disabled={!number}>{submit}</button>
      {invalid && <small role="alert">Masukkan nombor bulat yang melebihi sifar.</small>}
    </form>
  );
}

function CountButton({ item, onTap, dial }) {
  const { name, total, target } = item;
  const progress = Math.min(total / target, 1);
  const digits = fmt(total);
  return (
    <button type="button" ref={dial} className="zk-dial" aria-label={'Tambah satu ' + name} onClick={onTap}>
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r="76" fill="none" stroke="#ffffff38" strokeWidth="5" />
        {progress > 0 && <circle cx="80" cy="80" r="76" fill="none" stroke="#ffda89" strokeWidth="5"
          pathLength="100" strokeDasharray={progress * 100 + ' 100'} strokeLinecap="round" transform="rotate(-90 80 80)" />}
        <circle cx="80" cy="80" r="67" fill="#fafdf7" />
      </svg>
      <strong aria-live="polite" aria-atomic="true" style={{ fontSize: Math.min(3.25, 11 / digits.length) + 'em' }}>
        {digits}
      </strong>
      <span>Tekan +1</span>
    </button>
  );
}

function Counter({ item, record, showList, dial }) {
  const [edit, setEdit] = useState(null);
  const { name, text, ar, target, total, manual, wirid } = item;
  function change(type, amount) {
    record({ type, name, amount });
    setEdit(null);
  }

  return (
    <section className="zk-card" aria-label={'Kaunter ' + name}>
      <div className="zk-face">
        <div className="zk-toolbar">
          <button type="button" onClick={showList} aria-label={'Pilih zikir, ' + name} aria-controls="zk-choices">
            <span>{name}</span><ChevronIcon />
          </button>
          <button type="button" aria-label={'Ubah sasaran ' + name + ', ' + target + ' kali'}
            aria-expanded={edit === 'target'} onClick={() => setEdit(edit === 'target' ? null : 'target')}>
            Sasaran {fmt(target)}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 5 4 4M4 20l4-1L21 6l-3-3L5 16z" />
            </svg>
          </button>
        </div>
        {edit === 'target' && <NumberForm label="Sasaran harian" initial={target} submit="Simpan"
          onSave={n => change('target', n)} onCancel={() => setEdit(null)} />}
        <div className="zk-phrase">
          {ar && <p lang="ar" dir="rtl" className={ar.length > 35 ? 'long' : ''}>{ar}</p>}
          <h3 dir="auto">{text ?? name}</h3>
        </div>
        <div className="zk-controls">
          <button type="button" className="zk-side" disabled={!manual} aria-label={'Tolak satu ' + name + ' sendiri'}
            onClick={() => change('undo')}><span>−1</span>Tolak</button>
          <CountButton item={item} dial={dial} onTap={() => change('add', 1)} />
          <button type="button" className="zk-side" disabled={!manual} aria-label={'Reset kiraan sendiri ' + name}
            aria-expanded={edit === 'reset'} onClick={() => setEdit('reset')}>
            <span><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 4v6h6M3.5 10a9 9 0 1 1 1.9 8" />
            </svg></span>Reset
          </button>
        </div>
        <p className="zk-breakdown"><span><b>{fmt(manual)}</b> sendiri</span><span><b>{fmt(wirid)}</b> daripada wirid</span></p>
        {total >= target && <p className="zk-complete"><TickIcon /> Sasaran dicapai</p>}
        {edit === 'reset' && <div className="zk-reset">
          <p>Padam {fmt(manual)} bacaan {name} yang dicatat sendiri? Kiraan wirid kekal.</p>
          <button type="button" onClick={() => setEdit(null)}>Batal</button>
          <button type="button" onClick={() => change('reset')}>Ya, reset</button>
        </div>}
      </div>
      <NumberForm label="Bilangan dibaca" submit="+ Tambah" onSave={n => change('add', n)} />
    </section>
  );
}

function CustomZikir({ onChoose }) {
  const [value, setValue] = useState('');
  function submit(event) {
    event.preventDefault();
    if (!value.trim()) return;
    onChoose(value.trim());
    setValue('');
    event.currentTarget.closest('details').open = false;
  }

  return (
    <details className="zk-custom">
      <summary>Tambah zikir sendiri</summary>
      <form className="zk-form" onSubmit={submit}>
        <input aria-label="Nama zikir" placeholder="Nama zikir" value={value} maxLength={80} dir="auto"
          onChange={event => setValue(event.target.value)} />
        <button type="submit" disabled={!value.trim()}>Pilih</button>
      </form>
    </details>
  );
}

export default function DhikrSection({ dhikr, record, openWirid }) {
  const [picked, setPicked] = useState(dhikr.name);
  const list = useRef(null);
  const dial = useRef(null);
  const items = zikirList(dhikr);
  const selected = items.find(item => item.name === picked) ?? items[0];

  function choose(value) {
    const name = nameFor(value, dhikr.entries);
    if (!items.some(item => item.name === name)) record({ type: 'create', name });
    setPicked(name);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => dial.current?.focus({ preventScroll: true }));
  }

  function showList() {
    list.current.focus({ preventScroll: true });
    list.current.scrollIntoView({ block: 'start' });
  }

  return (
    <div className="zk-page">
      <Counter key={selected.name} item={selected} record={record} showList={showList} dial={dial} />
      <WiridButton onClick={openWirid} subtitle="Kiraan wirid masuk terus ke Zikir" />
      <section className="zk-list" id="zk-choices" ref={list} tabIndex="-1" aria-labelledby="zk-heading">
        <div className="zk-heading">
          <h3 id="zk-heading">Senarai zikir</h3>
          <span>Jumlah <strong>{fmt(dhikr.count)} kali</strong></span>
        </div>
        {items.map(item => (
          <button type="button" key={item.name} aria-pressed={selected.name === item.name}
            className="zk-option" onClick={() => choose(item.name)}>
            <span className="zk-radio">{selected.name === item.name && <TickIcon />}</span>
            <span><strong dir="auto">{item.name}</strong>{item.text && <small>{item.text}</small>}</span>
            <span className="zk-value">{fmt(item.total)} kali
              {item.wirid > 0 && <small>{fmt(item.wirid)} wirid</small>}
            </span>
          </button>
        ))}
        <CustomZikir onChoose={choose} />
      </section>
    </div>
  );
}
