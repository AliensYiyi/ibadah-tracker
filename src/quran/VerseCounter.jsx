import { useId, useState } from 'react';
import { rangeLabel, readerUrl, verseAt, verseLabel, verseTotal } from './chapters.js';
import { dayReading, planReading } from './progress.js';

export function ReaderLink({ number, children, className }) {
  const href = readerUrl(number);
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer"
      aria-label={children + ' di Quran.com, ' + verseLabel(number)}>
      {children}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 18 18 6M7 6h11v11" />
      </svg>
    </a>
  );
}

export default function VerseCounter({ book, date, chapter, save }) {
  const [draft, setDraft] = useState('');
  const [share, setShare] = useState(true);
  const inputId = useId();
  const first = chapter
    ? chapter.first + (dayReading(book, date).routine[chapter.number] ?? 0)
    : book.position + 1;
  const current = verseAt(first);
  if (!current || (chapter && first > chapter.last)) return null;

  const limit = (chapter?.last ?? verseTotal) - first + 1;
  const remaining = current.surah.last - first + 1;
  const count = /^\d+$/.test(draft) ? Number(draft) : NaN;
  const plan = planReading(book, date, count, chapter?.number, share);
  const invalid = draft !== '' && !plan && count !== 0;

  function adjust(by) {
    const base = Number.isSafeInteger(count) ? count : 0;
    setDraft(String(Math.max(0, Math.min(limit, base + by))));
  }

  function submit(event) {
    event.preventDefault();
    if (plan) {
      save(plan.entry);
      setDraft('');
    }
  }

  return (
    <form className="verse-form" onSubmit={submit} noValidate>
      <div className="verse-form-title">
        <label htmlFor={inputId}>{chapter ? 'Bilangan ayat dibaca' : 'Tambah bacaan khatam'}</label>
        <span>Mulai {chapter ? 'ayat ' + current.ayah : verseLabel(first)}</span>
      </div>
      <div className="verse-stepper">
        <button type="button" aria-label="Tolak satu ayat" disabled={!count || invalid} onClick={() => adjust(-1)}>−</button>
        <div>
          <input type="text" id={inputId} value={draft} inputMode="numeric" pattern="[0-9]*" placeholder="0"
            autoComplete="off" onFocus={event => event.target.select()} aria-invalid={invalid}
            aria-describedby={inputId + '-preview'} onChange={event => setDraft(event.target.value.trim())} />
          <span>ayat</span>
        </div>
        <button type="button" aria-label="Tambah satu ayat" disabled={count >= limit || invalid}
          onClick={() => adjust(1)}>+</button>
      </div>
      <div className="verse-presets">
        {[5, 10].map(n => <button type="button" key={n} disabled={invalid || (count || 0) + n > limit}
          onClick={() => adjust(n)}>+{n}</button>)}
        <button type="button" onClick={() => setDraft(String(remaining))}>Hingga akhir surah</button>
      </div>
      <div className="verse-preview" id={inputId + '-preview'} aria-live="polite">
        {invalid ? <p className="verse-error" role="alert">Masukkan nombor bulat dari 1 hingga {limit}.</p>
          : plan ? <>
            <p><strong>{rangeLabel(first, plan.entry.last)}</strong> · {count} ayat</p>
            {chapter && (plan.possible > 0
              ? <label className="qr-include">
                  <input type="checkbox" checked={share} onChange={event => setShare(event.target.checked)} />
                  Turut sambung khatam sebanyak {plan.possible} ayat
                </label>
              : <p>Bacaan harian sahaja. Kedudukan khatam kekal.</p>)}
            {plan.advance > 0 && <p>{plan.entry.last === verseTotal ? 'Selesai khatam selepas disimpan.'
              : 'Seterusnya · ' + verseLabel(plan.entry.last + 1)}</p>}
          </> : <p>Taip jumlah ayat atau gunakan butang + dan −.</p>}
      </div>
      <button className="qr-main-button" type="submit" disabled={!plan}>
        {plan ? 'Simpan ' + count + ' ayat' : 'Simpan bacaan'}
      </button>
    </form>
  );
}
