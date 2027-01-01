import { fardu } from './recitations.js';

export const travelModes = ['Jamak & Qasar', 'Jamak sahaja', 'Qasar sahaja'];
export const travelPairs = [['Zohor', 'Asar'], ['Maghrib', 'Isyak']];
export const travelTimes = ['Taqdim', 'Takhir'];
export const qasarPrayers = Object.keys(fardu).filter(name => fardu[name].count === 4);

const names = {
  Zohor: ['الظُّهْرِ', 'الظُّهْرُ'],
  Asar: ['الْعَصْرِ', 'الْعَصْرُ'],
  Maghrib: ['الْمَغْرِبِ', 'الْمَغْرِبُ'],
  Isyak: ['الْعِشَاءِ', 'الْعِشَاءُ'],
};

const units = {
  2: ['رَكْعَتَيْنِ قَصْرًا', 'dua rakaat secara qasar'],
  3: ['ثَلَاثَ رَكَعَاتٍ', 'tiga rakaat'],
  4: ['أَرْبَعَ رَكَعَاتٍ', 'empat rakaat'],
};

// The prayer whose time is being used takes "majmu'an ilaihi".
// Both prayers still start with their own intention and end with their own salam.
function prayerAt(name, other, time, shorten) {
  const qasar = shorten && qasarPrayers.includes(name);
  const count = qasar ? 2 : fardu[name].count;
  const [arabicUnits, malayUnits] = units[count];
  let join = '';
  if (other) {
    join = name === time
      ? ` مَجْمُوعًا إِلَيْهِ ${names[other][1]}`
      : ` مَجْمُوعًا إِلَى ${names[other][0]}`;
  }
  const when = other ? `, dijamakkan dengan ${other} dalam waktu ${time}` : '';
  return {
    name, count, qasar,
    intention: [
      `أُصَلِّي فَرْضَ ${names[name][0]} ${arabicUnits}${join} أَدَاءً لِلَّهِ تَعَالَى`,
      `Sahaja aku menunaikan solat fardu ${name} ${malayUnits}${when} kerana Allah Taala.`,
    ],
  };
}

function requirements(shorten) {
  return {
    id: 'musafirSyarat', title: 'Syarat musafir', type: 'Semak sebelum solat',
    text: 'Panduan ini untuk perjalanan yang diharuskan syarak dengan destinasi yang jelas.',
    points: [
      'Perjalanan mencapai dua marhalah. Mufti Selangor menggunakan 81 km sebagai panduan. Rujuk ketetapan pihak berkuasa agama negeri anda.',
      'Mulakan rukhsah setelah melepasi sempadan kawasan tempat tinggal, bukan sebaik keluar dari rumah.',
      'Jika sudah berniat tinggal empat hari penuh atau lebih di destinasi, tidak termasuk hari tiba dan pulang, kelonggaran musafir berakhir apabila tiba di situ.',
      ...(shorten ? [
        'Untuk qasar, kekal sebagai musafir sehingga selesai solat. Jika mengikut imam yang solat penuh atau status musafir imam tidak diketahui, sempurnakan empat rakaat.',
      ] : []),
    ],
    note: 'Subuh dikerjakan seperti biasa. Maghrib boleh dijamakkan dengan Isyak dan kekal tiga rakaat.',
    refs: ['syaratMusafir', 'tempohMusafir', 'sempadan'],
  };
}

function timingGuide(pair, timing) {
  const [first, second] = pair;
  const early = timing === 'Taqdim';
  return {
    id: 'musafirWaktu', title: 'Niat jamak ' + timing.toLowerCase(),
    type: early ? 'Ketika solat ' + first : 'Dalam waktu ' + first,
    text: early
      ? `Semasa menunaikan ${first}, niat dalam hati untuk menghimpunkan ${second} bersamanya. Sebaiknya ketika takbiratul ihram, sebelum selesai solat pertama.`
      : `Dalam waktu ${first}, niat dalam hati untuk melewatkan ${first} dan menghimpunkannya dengan ${second} pada waktu ${second}. Niatkan awal, ketika masih ada masa untuk sekurang-kurangnya satu rakaat.`,
    points: early ? [
      `Dahulukan ${first}. Selepas salam, teruskan dengan ${second} tanpa jeda yang panjang.`,
      'Kekal sebagai musafir sekurang-kurangnya hingga selesai takbiratul ihram solat kedua untuk jamak taqdim.',
    ] : [
      `Contoh niat dalam hati ialah “Aku akan menunaikan ${first} bersama ${second} dalam waktu ${second}.”`,
      `Disunatkan mendahulukan ${first}. Jika dimulakan dengan ${second}, jamak takhir tetap sah.`,
      'Kekal sebagai musafir sehingga selesai kedua-dua solat.',
    ],
    note: 'Setiap solat mempunyai niat, takbiratul ihram dan salam tersendiri.',
    refs: ['niatMusafir', 'tertibJamak', 'syaratMusafir'],
  };
}

function prayerStep(prayer, index, time, joined) {
  const { name, count, qasar, intention } = prayer;
  const label = joined ? (index === 0 ? 'Solat pertama' : 'Solat kedua') : 'Qasar sahaja';
  const start = qasar
    ? `Niatkan solat fardu ${name} secara qasar dalam hati semasa takbiratul ihram.`
    : `Niatkan solat fardu ${name} dalam hati semasa takbiratul ihram. Tunaikan ${count} rakaat seperti biasa.`;
  const ending = qasar
    ? 'Pada rakaat kedua, selepas sujud kedua, duduk untuk tahiyat akhir, berselawat dan beri salam.'
    : `Sunat membaca tahiyat awal pada rakaat kedua. Sempurnakan tahiyat akhir dan selawat pada rakaat ${count === 3 ? 'ketiga' : 'keempat'}, kemudian beri salam.`;
  return {
    id: 'musafirSolat' + index, title: `${name} · ${count} rakaat`,
    type: `${label} · Waktu ${time}`,
    text: start, label: 'Contoh lafaz niat', verses: [intention],
    note: ending,
    refs: ['lafazMusafir', 'niatMusafir', 'rukun', 'niat'],
  };
}

export function musafirGuide({ mode, pair, timing, single }) {
  const joined = mode !== 'Qasar sahaja';
  const shorten = mode !== 'Jamak sahaja';
  const selected = joined ? travelPairs[pair] : [single];
  if (!travelModes.includes(mode) || !selected || (joined ? !travelTimes.includes(timing) : !qasarPrayers.includes(single))) {
    throw new RangeError('Pilihan solat musafir tidak sah.');
  }
  const time = joined && timing === 'Takhir' ? selected[1] : selected[0];
  const prayers = selected.map((name, index) => prayerAt(name, selected[1 - index], time, shorten));
  const descriptions = {
    'Jamak & Qasar': 'Himpunkan dua solat dalam satu waktu dan pendekkan solat empat rakaat kepada dua.',
    'Jamak sahaja': 'Himpunkan dua solat dalam satu waktu dengan bilangan rakaat penuh.',
    'Qasar sahaja': 'Pendekkan solat empat rakaat kepada dua dalam waktunya sendiri.',
  };
  const reminder = !joined ? 'Niat qasar semasa takbiratul ihram.'
    : timing === 'Takhir'
      ? `Niat jamak takhir perlu dibuat dalam waktu ${selected[0]}, sebelum masuk waktu ${time}.`
      : `Niat jamak taqdim semasa solat ${selected[0]}. Selepas salam, teruskan dengan ${selected[1]}.`;
  return {
    time, prayers, description: descriptions[mode], reminder,
    summary: prayers.map(p => `${p.name} ${p.count} rakaat`).join(' → '),
    items: [
      requirements(shorten),
      ...(joined ? [timingGuide(selected, timing)] : []),
      ...prayers.map((prayer, index) => prayerStep(prayer, index, time, joined)),
    ],
  };
}
