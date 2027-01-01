import { useState } from 'react';
import { fardu, optionalReadings, readings } from './recitations.js';
import { prayerPillars } from './rukun.js';
import { sunatPrayers, twoRakaat } from './sunat.js';
import { jenazahGenders, jenazahRoles, jenazahSteps } from './jenazah.js';
import { musafirGuide, qasarPrayers, travelModes, travelPairs, travelTimes } from './musafir.js';
import { sources } from './sources.js';
import './guide.css';

export function GuideButton({ onClick }) {
  return (
    <button type="button" className="open-guide" onClick={onClick}>
      <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7"
        strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
        <path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14" />
      </svg>
      Kaifiat Solat
    </button>
  );
}

function References({ ids }) {
  return (
    <details className="guide-sources">
      <summary>Rujukan ({ids.length})</summary>
      {ids.map((id) => (
        <a href={sources[id].url} key={id} target="_blank" rel="noopener noreferrer">
          {sources[id].title}
        </a>
      ))}
    </details>
  );
}

function Reading({ entry, verses = entry.verses }) {
  return (
    <div className="guide-reading">
      {entry.label && <p className="reading-label">{entry.label}</p>}
      {verses.map(([arabic, meaning, stage], index) => (
        <div key={index} className="guide-pair">
          {entry.id === 'tahiyatAkhir' && index === readings.tahiyat.length && (
            <strong id="guide-inline-selawat" tabIndex={-1}>Selawat Ibrahimiyyah</strong>
          )}
          {stage && <strong>{stage}</strong>}
          {entry.id === 'fatihah' && <strong>Ayat {index + 1}</strong>}
          <p lang="ar" dir="rtl">{arabic}</p>
          <p className="guide-meaning">{meaning}</p>
        </div>
      ))}
    </div>
  );
}

function SunatSteps({ entry }) {
  const [choice, setChoice] = useState(0);
  const rawatib = entry.id === 'qabliyah' || entry.id === 'badiyah';
  const verses = rawatib ? [entry.intentions[choice].slice(0, 2)] : entry.intentions;
  return (
    <>
      <h4>Contoh lafaz niat</h4>
      {rawatib && (
        <label className="rawatib-choice">
          Waktu {entry.title}
          <select value={choice} onChange={event => setChoice(Number(event.target.value))}>
            {entry.intentions.map(([, , time], index) => <option key={time} value={index}>{time}</option>)}
          </select>
        </label>
      )}
      <div aria-live="polite">
        {rawatib && <p className="rawatib-tip">{entry.intentions[choice][3]}</p>}
        <Reading entry={entry} verses={verses} />
      </div>
      <h4>Cara solat {entry.title}</h4>
      <ol>
        {entry.steps.map((step) => typeof step === 'string' ? (
          <li key={step}>{step}</li>
        ) : (
          <li key={step.id} className="guide-dua">
            <strong>Sujud terakhir · Doa pilihan</strong>
            <p>{step.text}</p>
            <Reading entry={step} />
          </li>
        ))}
      </ol>
      <details className="two-units">
        <summary>Cara mengerjakan dua rakaat</summary>
        <ol>{twoRakaat.map((step) => <li key={step}>{step}</li>)}</ol>
      </details>
    </>
  );
}

function focusGuideItem(id) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: 'start' });
}

function GuideItem({ entry, number, expanded, toggle, goTo, tahiyatOpen }) {
  const contentId = 'guide-' + entry.id;
  const selawatShown = entry.id === 'selawat' && tahiyatOpen;
  return (
    <article className="guide-item">
      <h3>
        <button type="button" id={contentId + '-heading'} className="guide-row" aria-expanded={expanded}
          aria-controls={expanded ? contentId : undefined} onClick={toggle}>
          <span className="guide-index" aria-hidden="true">{number}</span>
          <span className="guide-heading">{entry.title}<small>{entry.type === 'Bacaan' ? 'Rukun bacaan' : entry.type}</small></span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 8 5 5 5-5" />
          </svg>
        </button>
      </h3>
      {expanded && (
        <div id={contentId} className="guide-body">
          {entry.count && <strong className="guide-units">{entry.count}</strong>}
          <p>{entry.text}</p>
          {entry.points && <ul>{entry.points.map(point => <li key={point}>{point}</li>)}</ul>}
          {entry.sections?.map(section => <Reading key={section.id} entry={section} />)}
          {selawatShown ? (
            <button type="button" className="related-reading" onClick={() => focusGuideItem('guide-inline-selawat')}>
              Lihat selawat dalam tahiyat akhir
            </button>
          ) : entry.verses && <Reading entry={entry} />}
          {entry.steps && <SunatSteps entry={entry} />}
          {entry.note && <p className="guide-note">{entry.note}</p>}
          {entry.links?.map((id) => (
            <button type="button" className="related-reading" key={id} onClick={() => goTo(id)}>
              {optionalReadings.find((reading) => reading.id === id).title}
            </button>
          ))}
          <References ids={entry.intentions ? [...entry.refs, 'niat'] : entry.refs} />
        </div>
      )}
    </article>
  );
}

const categories = ['13 Rukun', 'Bacaan sunat', 'Solat sunat', 'Solat jenazah', 'Jamak & Qasar'];
const pairLabels = travelPairs.map(pair => pair.join(' + '));

function GuideChoices({ label, values, selected, onChange }) {
  return (
    <div className="guide-choice">
      <strong>{label}</strong>
      <div className="guide-switch" role="group" aria-label={label}>
        {values.map(value => (
          <button type="button" key={value} aria-pressed={value === selected}
            onClick={() => onChange(value)}>{value}</button>
        ))}
      </div>
    </div>
  );
}

function TravelOptions({ selection, update, plan }) {
  const { mode, pair, timing, single } = selection;
  return (
    <div className="guide-intro guide-options">
      <h3>Solat musafir</h3>
      <GuideChoices label="Cara solat" values={travelModes} selected={mode} onChange={mode => update({ mode })} />
      <p>{plan.description}</p>
      {mode === 'Qasar sahaja' ? (
        <GuideChoices label="Solat fardu" values={qasarPrayers} selected={single} onChange={single => update({ single })} />
      ) : (
        <>
          <GuideChoices label="Pasangan solat" values={pairLabels} selected={pairLabels[pair]}
            onChange={value => update({ pair: pairLabels.indexOf(value) })} />
          <GuideChoices label="Waktu jamak" values={travelTimes} selected={timing} onChange={timing => update({ timing })} />
        </>
      )}
      <div className="travel-result" aria-live="polite" aria-atomic="true">
        <strong>Waktu {plan.time}</strong>
        <p>{plan.summary}</p>
        <p>{plan.reminder}</p>
      </div>
    </div>
  );
}

export default function PrayerGuide({ openWirid }) {
  const [prayer, setPrayer] = useState('Subuh');
  const [category, setCategory] = useState(categories[0]);
  const [gender, setGender] = useState('Lelaki');
  const [role, setRole] = useState('Makmum');
  const [travel, setTravel] = useState({ mode: travelModes[0], pair: 0, timing: 'Taqdim', single: 'Zohor' });
  const [opened, setOpened] = useState([]);
  const [large, setLarge] = useState(false);
  const plan = category === 'Jamak & Qasar' ? musafirGuide(travel) : null;
  const items = {
    '13 Rukun': prayerPillars(prayer),
    'Bacaan sunat': optionalReadings,
    'Solat sunat': sunatPrayers,
    'Solat jenazah': jenazahSteps(gender, role),
    'Jamak & Qasar': plan?.items,
  }[category];
  const allOpen = items.every(entry => opened.includes(entry.id));
  const { count, tip } = fardu[prayer];

  function changeGroup(group, id) {
    setCategory(group);
    setOpened(id ? [id] : []);
    if (id) {
      requestAnimationFrame(() => focusGuideItem('guide-' + id + '-heading'));
    } else {
      window.scrollTo(0, 0);
    }
  }

  function toggle(id) {
    setOpened((old) => old.includes(id) ? old.filter((value) => value !== id) : [...old, id]);
  }

  function updateTravel(changes) {
    const next = { ...travel, ...changes };
    setTravel(next);
    setOpened(musafirGuide(next).items.map(entry => entry.id).filter(id => allOpen || opened.includes(id)));
  }

  return (
    <section className={`guide ${large ? 'large-arabic' : ''}`} aria-label="Kaifiat Solat">
      <nav className="guide-categories" aria-label="Bahagian panduan">
        {categories.map(label => (
          <button type="button" key={label} aria-pressed={label === category}
            onClick={() => changeGroup(label)}>{label}</button>
        ))}
        <button type="button" onClick={openWirid} aria-haspopup="dialog" aria-controls="wirid">Wirid &amp; Doa</button>
      </nav>
      {category === '13 Rukun' ? (
        <div className="fardu-choice">
          <div role="group" aria-label="Pilih solat fardu">
            {Object.keys(fardu).map((name) => (
              <button key={name} type="button" aria-pressed={prayer === name}
                onClick={() => setPrayer(name)}>{name}</button>
            ))}
          </div>
          <div aria-live="polite">
            <h3>{prayer} · {count} rakaat</h3>
            <p>{tip || `Sunat membaca tahiyat awal pada rakaat kedua. Duduk untuk tahiyat akhir pada rakaat ${count === 3 ? 'ketiga' : 'keempat'}.`}</p>
          </div>
        </div>
      ) : category === 'Solat jenazah' ? (
        <div className="guide-intro guide-options">
          <h3>Solat jenazah</h3>
          <p>Fardu kifayah untuk satu jenazah dewasa yang ada di hadapan. Empat takbir sambil berdiri jika mampu, tanpa rukuk atau sujud.</p>
          <GuideChoices label="Jantina jenazah" values={jenazahGenders} selected={gender} onChange={setGender} />
          <GuideChoices label="Peranan anda" values={jenazahRoles} selected={role} onChange={setRole} />
        </div>
      ) : plan ? (
        <TravelOptions selection={travel} update={updateTravel} plan={plan} />
      ) : (
        <div className="guide-intro">
          <h3>{category}</h3>
          <p>{category === 'Bacaan sunat'
            ? 'Pilih bacaan untuk melihat teks Arab dan maksudnya dalam bahasa Melayu. Setiap bacaan disertakan dengan panduan bila ia dibaca.'
            : 'Niat dalam hati semasa takbiratul ihram. Lafaz niat sebelum takbir hanya untuk membantu. Surah yang dicadangkan ialah contoh pilihan.'}</p>
        </div>
      )}
      <div className="guide-controls">
        <button type="button" onClick={() => setOpened(allOpen ? [] : items.map((entry) => entry.id))}>
          {allOpen ? 'Tutup semua' : 'Buka semua'}
        </button>
        <button type="button" onClick={() => setLarge(!large)} aria-pressed={large}>
          {large ? 'Saiz tulisan asal' : 'Besarkan tulisan Arab'}
        </button>
      </div>
      {items.map((entry, index) => (
        <GuideItem key={entry.id} number={index + 1} entry={entry} expanded={opened.includes(entry.id)}
          tahiyatOpen={opened.includes('tahiyatAkhir')}
          toggle={() => toggle(entry.id)} goTo={(id) => changeGroup('Bacaan sunat', id)} />
      ))}
      <footer className="guide-footer">
        <p>Panduan mazhab Syafii. {category !== 'Solat jenazah' && 'Contoh bacaan untuk solat bersendirian. '}Niat di dalam hati. Lafaz niat hanya sebagai panduan. Maksud Melayu diringkaskan untuk pemahaman.</p>
        <button type="button" onClick={() => window.scrollTo(0, 0)}>Kembali ke atas</button>
      </footer>
    </section>
  );
}
