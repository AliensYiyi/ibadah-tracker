import { fardu, postureReadings, readings } from './recitations.js';

export function prayerPillars(name) {
  const { count, intention } = fardu[name];
  const last = ['','','kedua','ketiga','keempat'][count];
  const number = ['','','dua','tiga','empat'][count];
  return [
    {
      id: 'berdiri', title: 'Berdiri bagi yang mampu', type: 'Perbuatan',
      text: 'Pastikan sudah masuk waktu, suci daripada hadas, serta badan, pakaian dan tempat solat bersih daripada najis. Tutup aurat dan berdiri tegak menghadap kiblat jika mampu.',
      note: 'Tiada lafaz khas untuk berdiri. Mulakan solat dengan niat di hati semasa takbiratul ihram.',
      refs: ['rukun', 'kaifiat'],
    },
    {
      id: 'niat', title: 'Niat', type: 'Hati',
      text: `Hadirkan dalam hati bahawa anda hendak menunaikan solat fardu ${name} ketika bertakbir. Lafaz sebelum takbir boleh membantu menghadirkan niat dan tidak diwajibkan.`,
      label: 'Contoh lafaz untuk solat bersendirian dalam waktu',
      verses: [[intention, `Aku menunaikan solat fardu ${name} ${number} rakaat pada waktunya kerana Allah Taala.`]],
      refs: ['niat', 'kaifiat', 'esolat'],
    },
    {
      id: 'takbir', title: 'Takbiratul ihram', type: 'Bacaan',
      text: 'Bagi yang mampu berdiri, lafazkan takbir semasa berdiri tegak. Sertakan niat di dalam hati pada masa yang sama.',
      label: 'Lafaz takbir', verses: [readings.takbir],
      note: 'Pada rakaat pertama, disunatkan membaca doa iftitah selepas takbir, sebelum al-Fatihah.',
      links: ['iftitah', 'peralihan'],
      refs: ['niat', 'qauli', 'kaifiat'],
    },
    {
      id: 'fatihah', title: 'Surah al-Fatihah', type: 'Bacaan',
      text: 'Baca tujuh ayat al-Fatihah secara tertib pada setiap rakaat, termasuk basmalah. Disunatkan membaca isti‘azah sebelumnya dan mengucapkan amin selepasnya.',
      verses: readings.fatihah, label: 'Al-Fatihah · Ayat 1 hingga 7',
      note: 'Dalam solat bersendirian, sunat membaca surah atau ayat al-Quran selepas al-Fatihah pada dua rakaat pertama.',
      links: ['istiazah', 'amin'],
      refs: ['fatihah', 'qauli', 'surah', 'amin'],
    },
    {
      id: 'rukuk', title: 'Rukuk', type: 'Perbuatan',
      text: 'Bongkokkan badan hingga kedua-dua tangan boleh mencapai lutut. Letakkan tapak tangan pada lutut, ratakan belakang dan berhenti seketika sehingga tubuh tenang. Inilah tumakninah.',
      label: 'Tasbih sunat ketika rukuk',
      verses: postureReadings.rukuk.verses,
      refs: ['rukun', ...postureReadings.rukuk.refs, 'kaifiat'],
    },
    {
      id: 'iktidal', title: 'Iktidal', type: 'Perbuatan',
      text: 'Bangun daripada rukuk sehingga tegak semula dan bertumakninah.',
      label: 'Bacaan sunat ketika bangun dan setelah tegak',
      verses: postureReadings.iktidal.verses,
      note: name === 'Subuh' ? 'Pada rakaat kedua Subuh, sunat membaca doa qunut ketika berdiri ini, sebelum turun untuk sujud.' : '',
      links: name === 'Subuh' ? ['qunut'] : [],
      refs: name === 'Subuh' ? [...postureReadings.iktidal.refs, 'qunut', 'esolat'] : postureReadings.iktidal.refs,
    },
    {
      id: 'sujud', title: 'Dua kali sujud', type: 'Perbuatan',
      text: 'Letakkan dahi yang terdedah, kedua-dua tapak tangan, kedua-dua lutut dan hujung jari kedua-dua kaki di tempat sujud. Bertumakninah dalam setiap sujud.',
      label: 'Tasbih sunat bagi kedua-dua sujud',
      verses: postureReadings.sujud.verses,
      note: 'Selepas sujud pertama, duduk sebentar seperti langkah berikut. Kemudian sujud kali kedua.',
      refs: ['sujud', ...postureReadings.sujud.refs],
    },
    {
      id: 'duduk', title: 'Duduk antara dua sujud', type: 'Perbuatan',
      text: 'Angkat kepala dan badan daripada sujud pertama. Duduk tegak dan bertumakninah sebelum sujud kedua.',
      label: 'Contoh doa sunat',
      verses: postureReadings.duduk.verses,
      note: count === 2
        ? 'Selepas sujud kedua pada rakaat pertama, bangun untuk rakaat kedua. Pada akhir rakaat kedua, duduk untuk tahiyat akhir.'
        : `Pada akhir rakaat pertama, bangun untuk rakaat kedua. Selepas sujud kedua pada rakaat kedua, sunat duduk untuk tahiyat awal. Kemudian teruskan solat hingga rakaat ${last}.`,
      links: count > 2 ? ['tahiyatAwal'] : [],
      refs: count > 2 ? ['duduk', 'sujud', 'awal'] : ['duduk', 'sujud'],
    },
    {
      id: 'dudukAkhir', title: 'Duduk tahiyat akhir', type: 'Perbuatan',
      text: `Selepas sujud kedua dalam rakaat ${last} solat ${name}, duduk untuk membaca tahiyat akhir, berselawat dan memberi salam.`,
      note: 'Tiada bacaan khas untuk perbuatan duduk itu sendiri. Mulakan dengan bacaan tahiyat akhir di bawah.',
      refs: ['rukun', 'kaifiat'],
    },
    {
      id: 'tahiyatAkhir', title: 'Tahiyat akhir', type: 'Bacaan',
      text: 'Ketika duduk pada rakaat terakhir, baca tasyahud hingga dua kalimah syahadah. Teruskan dengan selawat kepada Nabi dalam duduk yang sama.',
      label: 'Tahiyat akhir dan selawat Ibrahimiyyah', verses: readings.tahiyatAkhir,
      note: 'Selepas selesai selawat, teruskan dengan salam. Selawat pada rukun seterusnya sudah termasuk dalam bacaan ini.',
      refs: ['tahiyatLengkap', 'akhir', 'tahiyat', 'ibrahim', 'qauli'],
    },
    {
      id: 'selawat', title: 'Selawat kepada Nabi', type: 'Bacaan',
      text: 'Berselawat kepada Nabi Muhammad SAW selepas syahadah dalam tahiyat akhir ialah rukun. Jika sudah membaca selawat dalam bahagian Tahiyat akhir, anda tidak perlu mengulanginya.',
      label: 'Selawat Ibrahimiyyah', verses: readings.selawat,
      refs: ['selawat', 'ibrahim', 'qauli'],
    },
    {
      id: 'salam', title: 'Salam pertama', type: 'Bacaan',
      text: 'Ucapkan salam pertama. Sunat menoleh ke kanan ketika salam pertama, kemudian memberi salam kedua sambil menoleh ke kiri.',
      label: 'Contoh lafaz salam',
      verses: [readings.salam],
      refs: ['salam', 'qauli'],
    },
    {
      id: 'tertib', title: 'Tertib', type: 'Susunan',
      text: 'Ikut urutan rukun sepanjang solat. Setiap rakaat merangkumi al-Fatihah, rukuk, iktidal, sujud pertama, duduk antara dua sujud dan sujud kedua.',
      note: `Tertib tidak mempunyai lafaz khusus. Untuk ${name}, sempurnakan ${number} rakaat dan akhiri dengan tahiyat akhir, selawat serta salam.`,
      refs: ['rukun', 'kaifiat'],
    },
  ];
}
