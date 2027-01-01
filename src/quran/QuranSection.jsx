import { useState } from 'react';
import { addDays } from '../lib/prayers.js';
import { BookIcon } from '../AppIcons.jsx';
import { FlameIcon } from '../PrayerSection.jsx';
import { chapters, dailyChapters, rangeLabel, verseAt, verseLabel, verseNumber, verseTotal } from './chapters.js';
import { appendEntry, bookmark, dayReading, undoEntry } from './progress.js';
import VerseCounter, { ReaderLink } from './VerseCounter.jsx';
import './quran.css';

const dateFormat = new Intl.DateTimeFormat('ms-MY', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const dayFormat = new Intl.DateTimeFormat('ms-MY', { weekday: 'short', timeZone: 'UTC' });
const fmt = date => dateFormat.format(new Date(date));
const formatNumber = n => n.toLocaleString('en-MY');

function StartingPoint({ book, save, cancel }) {
  const current = verseAt(book.position);
  const [chapter, setChapter] = useState(current?.surah.number ?? '');
  const [verse, setVerse] = useState(String(current?.ayah ?? ''));
  const [fresh, setFresh] = useState(false);
  const selected = chapters[Number(chapter) - 1];
  const target = /^\d+$/.test(verse) ? verseNumber(Number(chapter), Number(verse)) : null;
  const choice = bookmark(book, target);
  const firstTime = book.position === null;
  const showError = verse !== '' && !target;
  function onSubmit(event) {
    event.preventDefault();
    if (choice) save(choice);
  }
  return (
    <section className="qr-panel qr-start">
      <div className="qr-title">
        <h3>{firstTime ? 'Di mana bacaan terakhir?' : 'Ubah kedudukan khatam'}</h3>
        {cancel && <button type="button" className="qr-text-button" onClick={cancel}>Batal</button>}
      </div>
      <p className="qr-note">Pilih ayat terakhir yang sudah dibaca. Kedudukan ini tidak menambah jumlah ayat hari ini.</p>
      <form onSubmit={onSubmit} noValidate>
        <label>Surah terakhir
          <select value={chapter} onChange={event => {
            setChapter(Number(event.target.value));
            setVerse('');
            setFresh(false);
          }}>
            <option disabled value="">Pilih surah</option>
            {chapters.map(s => <option key={s.number} value={s.number}>{s.number}. {s.name}</option>)}
          </select>
        </label>
        <label>Ayat terakhir
          <input type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" disabled={!selected}
            onFocus={event => event.target.select()}
            value={verse} aria-invalid={showError} placeholder={selected ? '1 hingga ' + selected.count : 'Pilih surah dahulu'}
            onChange={event => { setVerse(event.target.value.trim()); setFresh(false); }} />
        </label>
        <div aria-live="polite">
          {showError && <p className="verse-error">Pilih ayat 1 hingga {selected.count} bagi {selected.name}.</p>}
          {target && <p className="qr-note">{target === verseTotal ? 'Ayat terakhir al-Quran.'
            : 'Bacaan seterusnya · ' + verseLabel(target + 1)}</p>}
        </div>
        <button type="submit" className="qr-main-button" disabled={!choice}>Simpan kedudukan</button>
      </form>
      {book.position !== 0 && (fresh ? <div className="qr-restart">
        <p>Kembali ke Al-Fatihah ayat 1? Rekod harian dan streak dikekalkan.</p>
        <button className="qr-text-button" type="button" onClick={() => setFresh(false)}>Batal</button>
        <button className="qr-text-button" type="button" onClick={() => save(bookmark(book, 0))}>Ya, mula semula</button>
      </div> : <button type="button" className="qr-text-button qr-first"
        onClick={() => firstTime ? save(bookmark(book, 0)) : setFresh(true)}>
        {firstTime ? 'Saya baru mula · Al-Fatihah ayat 1' : 'Mulakan khatam baharu'}
      </button>)}
    </section>
  );
}

function BookmarkCard({ book, edit }) {
  const { position } = book;
  const here = verseAt(position);
  const complete = position === verseTotal;
  const percent = Math.floor(position * 1000 / verseTotal) / 10;
  return (
    <section className="qr-hero" aria-label="Progres khatam">
      <div className="qr-title">
        <span className="qr-eyebrow"><BookIcon /> Progres khatam</span>
        <button type="button" onClick={edit} aria-label="Ubah kedudukan khatam">Ubah</button>
      </div>
      <p>{complete ? 'Alhamdulillah' : here ? 'Terakhir dibaca' : 'Bacaan pertama'}</p>
      <h3>{complete ? 'Selesai khatam' : here ? here.surah.name : 'Al-Fatihah'}
        {here && !complete && <span> · Ayat {here.ayah}</span>}
      </h3>
      <div className="qr-track"><span style={{ width: position / verseTotal * 100 + '%' }} /></div>
      <div className="qr-numbers">
        <span>{formatNumber(position)} / {formatNumber(verseTotal)} ayat</span>
        <strong>{position > 0 && percent === 0 ? '<0.1' : percent}%</strong>
      </div>
      {!complete && <ReaderLink className="qr-continue" number={position + 1}>
        {'Sambung baca · ' + verseLabel(position + 1)}
      </ReaderLink>}
      {complete && <button type="button" onClick={edit} className="qr-continue">Mulakan khatam baharu</button>}
      {here && <ReaderLink className="qr-reread" number={position}>
        {'Buka semula ' + verseLabel(position)}
      </ReaderLink>}
    </section>
  );
}

function Week({ book }) {
  const dates = Array.from({ length: 7 }, (_, i) => addDays(book.today, i - 6));
  return (
    <section className="qr-panel qr-week" aria-label="Streak bacaan al-Quran">
      <div className="qr-title">
        <h3>Streak bacaan</h3>
        <strong><FlameIcon /> {book.streak} hari</strong>
      </div>
      <ol>
        {dates.map(date => {
          const read = book.active.has(date);
          return (
            <li key={date} aria-current={date === book.today ? 'date' : undefined}
              aria-label={fmt(date) + (read ? ', ada bacaan' : ', belum direkodkan')}>
              {dayFormat.format(new Date(date))}
              <span className={read ? 'qr-active-day' : ''}>{read ? '✓' : Number(date.slice(8))}</span>
            </li>
          );
        })}
      </ol>
      <p className="qr-note">{book.active.has(book.today) ? 'Bacaan hari ini sudah direkodkan.' :
        'Simpan sekurang-kurangnya satu ayat khatam atau harian untuk hari ini.'}</p>
    </section>
  );
}

function DailySurah({ chapter, book, date, save }) {
  const { number, name, count, first, last } = chapter;
  const read = dayReading(book, date).routine[number] ?? 0;
  const done = read === count;
  const next = book.position + 1;
  const due = !done && next >= first + read && next <= last;
  return (
    <details className="qr-surah">
      <summary>
        <span className={'qr-surah-num' + (done ? ' qr-done' : '')}>{done ? '✓' : number}</span>
        <span><strong>{name}</strong><small>{read} / {count} ayat{due ? ' · Giliran khatam' : ''}</small></span>
        <span className="qr-expand">{done ? 'Selesai' : 'Baca & catat'} <b aria-hidden="true">⌄</b></span>
      </summary>
      <div className="qr-daily-body">
        <ReaderLink number={done ? first : first + read} className="qr-daily-link">
          {done ? 'Baca semula ' + name : 'Baca di Quran.com · Ayat ' + (read + 1)}
        </ReaderLink>
        {!done && <>
          {due && <p className="qr-note">Giliran khatam sekarang ayat {next - first + 1}. Hanya ayat yang bersambung boleh dikira untuk khatam.</p>}
          <VerseCounter key={book.nextId} book={book} date={date} chapter={chapter} save={save} />
        </>}
      </div>
    </details>
  );
}

function Journal({ book, date, daily, setDaily }) {
  const day = dayReading(book, date);
  const { quran } = daily;
  const latest = book.latest?.date === date ? book.latest : null;
  function updateNote(field, value) {
    setDaily(current => ({ ...current, quran: { ...current.quran, [field]: value } }));
  }
  return (
    <section className="qr-panel qr-journal">
      <div className="qr-title"><h3>Bacaan {date === book.today ? 'hari ini' : fmt(date)}</h3>
        <strong>{formatNumber(day.total)} ayat</strong>
      </div>
      {day.total > 0 && <p className="qr-note">Khatam +{day.advanced} ayat · Harian sahaja {day.total - day.advanced} ayat</p>}
      {day.entries.slice().reverse().map(entry => (
        <div className="qr-log" key={entry.id}>
          <span>{entry.kind === 'daily' ? 'Harian' : 'Khatam'} · {rangeLabel(entry.first, entry.last)}</span>
          <strong>+{entry.last - entry.first + 1}</strong>
        </div>
      ))}
      {latest && <button type="button" className="qr-text-button"
        onClick={() => setDaily(current => undoEntry(current, book, date))}>
        ↶ {latest.kind === 'mark' ? 'Batalkan perubahan kedudukan' : 'Batalkan bacaan terakhir'}
      </button>}
      <details className="qr-notes">
        <summary>Catatan dan muka surat</summary>
        <p className="qr-note">Rekod muka surat turut dikira untuk streak. Kedudukan khatam kekal.</p>
        <label>Nama surah (pilihan)
          <input value={quran.surah ?? ''} onChange={e => updateNote('surah', e.target.value)} />
        </label>
        <label>Bilangan muka surat (pilihan)
          <input type="number" inputMode="numeric" min="0" value={quran.pages ?? ''}
            onChange={e => { if (/^\d*$/.test(e.target.value)) updateNote('pages', e.target.value); }} />
        </label>
        <textarea aria-label="Catatan al-Quran" rows="3" placeholder="Tulis catatan untuk tarikh ini…"
          value={quran.note ?? ''} onChange={e => updateNote('note', e.target.value)} />
      </details>
    </section>
  );
}

export default function QuranSection({ tracker }) {
  const { quranBook: book, selectedDate: date, setDaily, daily, selectDate } = tracker;
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState(null);
  const setup = book.position === null;
  function save(entry) {
    if (!entry) return;
    setDaily(current => appendEntry(current, entry));
    setEditing(false);
    const change = entry.kind === 'mark' ? 'Kedudukan khatam dikemas kini.' :
      (entry.last - entry.first + 1) + ' ayat direkodkan.' +
      (entry.kind === 'daily' ? entry.advance ? ' Khatam bertambah ' + entry.advance + ' ayat.' : ' Kedudukan khatam kekal.' : '');
    setMessage({ id: entry.id, text: change });
  }

  return (
    <div className="qr-page">
      {date !== book.today && <div className="qr-past">
        <span>Rekod untuk {fmt(date)}. Khatam mengikut kedudukan terkini.</span>
        <button type="button" className="qr-text-button" onClick={() => selectDate(book.today)}>Hari ini</button>
      </div>}
      {setup || editing
        ? <StartingPoint book={book} save={save} cancel={setup ? null : () => setEditing(false)} />
        : <BookmarkCard book={book} edit={() => setEditing(true)} />}
      {message && message.id === book.latest?.id && !editing && <p role="status" className="qr-saved">{message.text}</p>}
      {!setup && !editing && <>
        {book.position < verseTotal && <section className="qr-panel">
          <VerseCounter key={book.nextId} book={book} date={date} save={save} />
        </section>}
        <Week book={book} />
        <section className="qr-panel qr-routines">
          <div className="qr-title"><h3>Bacaan harian</h3><span>{fmt(date)}</span></div>
          <p className="qr-note">Dikira untuk streak. Khatam hanya bergerak apabila bacaan sampai ke ayat seterusnya dalam turutan.</p>
          {dailyChapters.map(chapter => <DailySurah key={chapter.number} chapter={chapter} book={book} date={date} save={save} />)}
        </section>
      </>}
      {(!setup || daily.quran.note || daily.quran.pages || daily.quran.surah) &&
        <Journal book={book} date={date} daily={daily} setDaily={setDaily} />}
    </div>
  );
}
