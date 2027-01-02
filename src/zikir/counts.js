// The names used in the two wirid guides are shared keys, even when the
// full recitation in the guide is longer than the everyday form here.
export const choices = [
  { name: 'Istighfar', text: 'Astaghfirullah', ar: 'أَسْتَغْفِرُ اللَّهَ', aliases: ['Astagfirullah', 'Astaghfirullahalazim'] },
  { name: 'Tasbih', text: 'Subhanallah', ar: 'سُبْحَانَ اللَّهِ' },
  { name: 'Tahmid', text: 'Alhamdulillah', ar: 'الْحَمْدُ لِلَّهِ' },
  { name: 'Takbir', text: 'Allahu Akbar', ar: 'اللَّهُ أَكْبَرُ' },
  { name: 'Tahlil', text: 'La ilaha illallah', ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ' },
  { name: 'Selawat', text: 'Allahumma salli ‘ala Muhammad', ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ' },
  { name: 'Hauqalah', text: 'La hawla wa la quwwata illa billah', ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ' },
  { name: 'Tasbih dan pujian', text: 'Subhanallahi wa bihamdih', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ' },
  { name: 'Tauhid', text: 'La ilaha illallahu wahdahu la syarika lah', ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ' },
  { name: 'Doa perlindungan', text: 'Allahumma ajirna minan-nar', ar: 'اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ' },
];

const clean = value => typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
const key = text => text.normalize('NFD').toLowerCase().replace(/[\p{M}\s'’‘.-]/gu, '');
const aliases = new Map(choices.flatMap(({ name, text, ar, aliases = [] }) =>
  [name, text, ar, ...aliases].map(label => [key(label), name])));

export function nameFor(value, entries = []) {
  const name = clean(value);
  return aliases.get(key(name)) ?? entries.find(e => e.name.toLowerCase() === name.toLowerCase())?.name ?? name;
}

export function positiveAmount(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+$/.test(value.trim()))) return 0;
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 ? n : 0;
}

export function getCount(dhikr, name) {
  return dhikr.entries.find(item => item.name === name) ?? { name, manual: 0, wirid: 0, target: 100 };
}

export function zikirList(dhikr) {
  const custom = dhikr.entries.filter(item => !choices.some(choice => choice.name === item.name));
  return [...choices, ...custom].map(choice => {
    const counts = getCount(dhikr, choice.name);
    return { ...choice, ...counts, total: counts.manual + counts.wirid };
  });
}

function summary(name, entries) {
  const count = entries.reduce((sum, entry) => sum + entry.manual + entry.wirid, 0);
  return { name, count, entries };
}

export function readDhikr(saved) {
  // A legacy day held one editable name, target and count. Its count must
  // never be added again once the per-recitation entries have been saved.
  const name = nameFor(saved?.name) || choices[0].name;
  const rows = Array.isArray(saved?.entries) ? saved.entries :
    [{ name, manual: saved?.count, target: saved?.target }];
  const entries = [];
  for (const row of rows) {
    const title = nameFor(row?.name, entries);
    if (!title || entries.some(item => item.name === title)) continue;
    entries.push({ name: title, manual: positiveAmount(row.manual), wirid: positiveAmount(row.wirid),
      target: positiveAmount(row.target) || 100 });
  }
  return summary(name, entries);
}

export function updateDhikr(dhikr, action) {
  const name = nameFor(action.name, dhikr.entries);
  if (!name) return dhikr;
  const entry = { ...getCount(dhikr, name) };
  switch (action.type) {
    case 'add':
      if (!positiveAmount(action.amount)) return dhikr;
      entry.manual += Number(action.amount);
      break;
    case 'undo':
      if (!entry.manual) return dhikr;
      entry.manual--;
      break;
    case 'reset':
      if (!entry.manual) return dhikr;
      entry.manual = 0;
      break;
    case 'wirid':
      if (![1, -1].includes(action.by) || entry.wirid + action.by < 0) return dhikr;
      entry.wirid += action.by;
      break;
    case 'target':
      if (!positiveAmount(action.amount)) return dhikr;
      entry.target = Number(action.amount);
      break;
    case 'create':
      if (choices.some(choice => choice.name === name) || dhikr.entries.some(item => item.name === name)) return dhikr;
      break;
    default: return dhikr;
  }
  const entries = [...dhikr.entries];
  const index = entries.findIndex(item => item.name === name);
  if (index < 0) entries.push(entry);
  else entries[index] = entry;
  const next = summary(name, entries);
  return Number.isSafeInteger(next.count) ? next : dhikr;
}
