const surahExample = 'Selepas al-Fatihah, anda boleh membaca al-Kafirun pada rakaat pertama dan al-Ikhlas pada rakaat kedua.';
const twoUnits = '2 rakaat';

function twoRakaatIntention(name, arabic) {
  return [`أُصَلِّي سُنَّةَ ${arabic} رَكْعَتَيْنِ لِلَّهِ تَعَالَى`,
    `Sahaja aku solat sunat ${name} dua rakaat kerana Allah Taala.`];
}

function rawatibIntention(name, arabic, before, tip) {
  const time = before ? 'sebelum' : 'selepas';
  const position = before ? 'قَبْلِيَّةً' : 'بَعْدِيَّةً';
  return [
    `أُصَلِّي سُنَّةَ ${arabic} رَكْعَتَيْنِ ${position} لِلَّهِ تَعَالَى`,
    `Sahaja aku solat sunat dua rakaat ${time} solat fardu ${name} kerana Allah Taala.`,
    `${before ? 'Sebelum' : 'Selepas'} ${name}`,
    tip,
  ];
}

const rawatibSteps = [
  'Niatkan solat sunat Rawatib mengikut waktu yang dipilih semasa takbiratul ihram.',
  'Baca al-Fatihah pada setiap rakaat. Sunat membaca surah pilihan selepasnya.',
  'Selepas sujud kedua pada rakaat kedua, duduk untuk tahiyat akhir, berselawat dan beri salam.',
];

const rawatibRefs = ['rawatib', 'niatRawatib', 'rawatibSalam', 'rukun'];

const lastSujudTaubat = {
  id: 'sujudTaubat', label: 'Doa memohon keampunan',
  text: 'Selepas tasbih, anda boleh membaca doa ini. Doa ini juga boleh dibaca dalam sujud yang lain.',
  verses: [[
    'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ دِقَّهُ وَجِلَّهُ وَأَوَّلَهُ وَآخِرَهُ وَعَلَانِيَتَهُ وَسِرَّهُ',
    'Ya Allah, ampunkanlah semua dosaku, yang kecil dan yang besar, yang awal dan yang akhir, yang terang-terangan dan yang tersembunyi.',
  ]],
};

const lastSujudHajat = {
  id: 'sujudHajat', label: 'Doa Nabi Yunus',
  text: 'Selepas tasbih, anda boleh membaca doa Nabi Yunus daripada surah al-Anbiya’ ayat 87 dengan niat berdoa. Doa ini juga boleh dibaca dalam sujud yang lain.',
  verses: [[
    'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    'Tiada Tuhan selain Engkau. Maha Suci Engkau. Sesungguhnya aku termasuk dalam kalangan orang yang menzalimi diri sendiri.',
  ]],
};

export const twoRakaat = [
  'Berdiri menghadap kiblat jika mampu. Niatkan solat sunat yang dipilih dalam hati semasa takbiratul ihram.',
  'Baca al-Fatihah. Sunat membaca surah atau ayat pilihan selepasnya. Rukuk, iktidal, sujud, duduk antara dua sujud dan sujud kali kedua. Bertumakninah pada setiap kedudukan itu.',
  'Bangun untuk rakaat kedua. Ulang daripada bacaan al-Fatihah hingga sujud kedua.',
  'Duduk, baca tahiyat akhir dan selawat kepada Nabi, kemudian beri salam.',
];

export const sunatPrayers = [
  {
    id: 'qabliyah', title: 'Qabliyah', type: 'Rawatib sebelum solat fardu', count: '2 rakaat setiap salam',
    text: 'Tunaikan selepas masuk waktu solat dan sebelum menunaikan solat fardu berkenaan.',
    intentions: [
      rawatibIntention('Subuh', 'الصُّبْحِ', true, '2 rakaat sebelum Subuh · Muakkad'),
      rawatibIntention('Zohor', 'الظُّهْرِ', true, '2 atau 4 rakaat sebelum Zohor. Untuk 4 rakaat, lakukan dua kali dengan 2 rakaat setiap salam.'),
      rawatibIntention('Asar', 'الْعَصْرِ', true, '4 rakaat sebelum Asar · Ghairu muakkad. Ulang panduan 2 rakaat ini dua kali dengan salam berasingan.'),
      rawatibIntention('Maghrib', 'الْمَغْرِبِ', true, '2 rakaat sebelum Maghrib · Ghairu muakkad'),
      rawatibIntention('Isyak', 'الْعِشَاءِ', true, '2 rakaat sebelum Isyak · Ghairu muakkad'),
    ],
    steps: rawatibSteps,
    note: 'Muakkad bermaksud sunat yang sangat dituntut. Ghairu muakkad juga digalakkan, dengan penekanan yang lebih ringan.',
    refs: rawatibRefs,
  },
  {
    id: 'badiyah', title: 'Ba‘diyah', type: 'Rawatib selepas solat fardu', count: '2 rakaat setiap salam',
    text: 'Tunaikan selepas memberi salam solat fardu berkenaan, dalam waktunya. Pilihan Rawatib ini meliputi Zohor, Maghrib dan Isyak.',
    intentions: [
      rawatibIntention('Zohor', 'الظُّهْرِ', false, '2 rakaat selepas Zohor ialah sunat muakkad. Boleh tambah 2 rakaat lagi dengan salam berasingan.'),
      rawatibIntention('Maghrib', 'الْمَغْرِبِ', false, '2 rakaat selepas Maghrib · Muakkad'),
      rawatibIntention('Isyak', 'الْعِشَاءِ', false, '2 rakaat selepas Isyak · Muakkad'),
    ],
    steps: rawatibSteps,
    refs: rawatibRefs,
  },
  {
    id: 'dhuha', title: 'Dhuha', type: 'Waktu pagi', count: twoUnits,
    intentions: [twoRakaatIntention('Dhuha', 'الضُّحَى')],
    text: 'Tunaikan setelah matahari naik kira-kira segalah, sebelum matahari berada tegak di atas kepala. Semak waktu Dhuha setempat.',
    steps: [
      'Niatkan solat sunat Dhuha dua rakaat kerana Allah.',
      'Sempurnakan dua rakaat. Selepas al-Fatihah, baca surah yang mudah bagi anda.',
      'Akhiri dengan tahiyat akhir, selawat dan salam. Dua rakaat sudah memadai.',
    ],
    refs: ['niatDhuha', 'waktuDhuha', 'dhuha', 'rukun'],
  },
  {
    id: 'tahajud', title: 'Tahajud', type: 'Selepas bangun tidur malam', count: '2 rakaat atau lebih',
    intentions: [twoRakaatIntention('Tahajud', 'التَّهَجُّدِ')],
    text: 'Lakukan selepas solat Isyak dan setelah bangun daripada tidur, sebelum masuk waktu Subuh. Sepertiga akhir malam ialah waktu yang digalakkan.',
    steps: [
      'Mulakan dengan niat solat sunat Tahajud dua rakaat kerana Allah.',
      surahExample,
      'Beri salam selepas dua rakaat. Jika ingin menambah, teruskan dua rakaat lagi dengan salam yang berasingan.',
    ],
    refs: ['qiamTahajud', 'tahajud'],
  },
  {
    id: 'taubat', title: 'Taubat', type: 'Memohon keampunan', count: twoUnits,
    intentions: [twoRakaatIntention('Taubat', 'التَّوْبَةِ')],
    text: 'Apabila menyedari kesalahan, hentikan perbuatan itu, sesali dan berazam untuk tidak mengulanginya. Jika melibatkan hak orang lain, pulangkan hak itu atau mohon kemaafan mengikut keadaan.',
    steps: [
      'Berwuduk dengan sempurna. Niatkan solat sunat Taubat dua rakaat kerana Allah.',
      surahExample,
      lastSujudTaubat,
      'Duduk untuk tahiyat akhir, berselawat dan beri salam. Selepas salam, beristighfar dan mohonlah keampunan Allah dengan ikhlas.',
    ],
    refs: ['qiamTaubat', 'taubat', 'doaSujud', 'doaAmpun', 'muslim483'],
  },
  {
    id: 'hajat', title: 'Hajat', type: 'Memohon pertolongan Allah', count: 'Contoh 2 rakaat',
    intentions: [twoRakaatIntention('Hajat', 'الْحَاجَةِ')],
    text: 'Apabila mempunyai sesuatu hajat, pilih waktu yang sesuai untuk solat sunat. Panduan ini menggunakan cara dua rakaat.',
    steps: [
      'Niatkan solat sunat Hajat dua rakaat kerana Allah.',
      surahExample,
      lastSujudHajat,
      'Duduk untuk tahiyat akhir, berselawat dan beri salam. Selepas salam, puji Allah dan berselawat. Mohon hajat anda kepada Allah dan akhiri doa dengan selawat.',
    ],
    refs: ['qiamHajat', 'doaSujud', 'doaYunus', 'rukun'],
  },
  {
    id: 'witir', title: 'Witir', type: 'Selepas Isyak hingga sebelum Subuh', count: 'Contoh 2 + 1',
    intentions: [
      [...twoRakaatIntention('Witir', 'الْوِتْرِ'), 'Dua rakaat pertama'],
      ['أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَةً لِلَّهِ تَعَالَى', 'Sahaja aku solat sunat Witir satu rakaat kerana Allah Taala.', 'Satu rakaat terakhir'],
    ],
    text: 'Witir boleh dilakukan satu rakaat. Untuk tiga rakaat dengan dua salam, kerjakan dua rakaat dahulu dan kemudian satu rakaat berasingan.',
    steps: [
      'Niatkan dua rakaat daripada solat sunat Witir. Selepas al-Fatihah, contoh surah yang boleh dibaca ialah al-A‘la pada rakaat pertama dan al-Kafirun pada rakaat kedua.',
      'Sempurnakan dua rakaat dengan tahiyat akhir, selawat dan salam.',
      'Berdiri semula. Niatkan satu rakaat Witir semasa takbir yang baharu. Baca al-Fatihah dan, misalnya, surah al-Ikhlas.',
      'Rukuk dan iktidal. Pada separuh akhir Ramadan, sunat membaca qunut ketika iktidal rakaat terakhir. Sempurnakan dua sujud dengan duduk di antaranya, kemudian tahiyat akhir, selawat dan salam.',
    ],
    refs: ['witir', 'waktuWitir', 'qiamWitir', 'qunut'],
  },
];
