export const fardu = {
  Subuh: {
    count: 2,
    intention: 'أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ أَدَاءً لِلَّهِ تَعَالَى',
    tip: 'Qunut disunatkan semasa iktidal rakaat kedua. Selepas sujud kedua pada rakaat itu, duduk untuk tahiyat akhir.',
  },
  Zohor: {
    count: 4,
    intention: 'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ أَدَاءً لِلَّهِ تَعَالَى',
  },
  Asar: {
    count: 4,
    intention: 'أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ أَدَاءً لِلَّهِ تَعَالَى',
  },
  Maghrib: {
    count: 3,
    intention: 'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ أَدَاءً لِلَّهِ تَعَالَى',
  },
  Isyak: {
    count: 4,
    intention: 'أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ أَدَاءً لِلَّهِ تَعَالَى',
  },
};

// Each segment pairs an Arabic reading with its meaning in Malay.
const takbir = ['اللَّهُ أَكْبَرُ', 'Allah Maha Besar.'];
const salam = ['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', 'Semoga kesejahteraan dan rahmat Allah dilimpahkan kepada kamu.'];

const fatihah = [
  ['بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', 'Dengan nama Allah Yang Maha Pemurah, Maha Penyayang.'],
  ['ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ', 'Segala puji bagi Allah, Tuhan sekalian alam.'],
  ['ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', 'Yang Maha Pemurah, Maha Penyayang.'],
  ['مَٰلِكِ يَوْمِ ٱلدِّينِ', 'Yang menguasai hari pembalasan.'],
  ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', 'Hanya Engkau yang kami sembah dan hanya kepada-Mu kami meminta pertolongan.'],
  ['ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ', 'Bimbinglah kami ke jalan yang lurus.'],
  ['صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ', 'Jalan mereka yang Engkau beri nikmat, bukan jalan mereka yang dimurkai atau yang sesat.'],
];

const tahiyat = [
  ['التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ', 'Segala penghormatan yang diberkati, segala solat dan segala kebaikan adalah milik Allah.'],
  ['السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ', 'Sejahtera ke atasmu, wahai Nabi, berserta rahmat Allah dan keberkatan-Nya.'],
  ['السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ', 'Semoga sejahtera ke atas kami dan hamba-hamba Allah yang soleh.'],
  ['أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ', 'Aku bersaksi bahawa tiada Tuhan melainkan Allah dan aku bersaksi bahawa Muhammad ialah utusan Allah.'],
];

const selawat = [
  ['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', 'Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarga Baginda,'],
  ['كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', 'sebagaimana Engkau melimpahkan rahmat kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.'],
  ['اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', 'Ya Allah, berkatilah Nabi Muhammad dan keluarga Baginda,'],
  ['كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', 'sebagaimana Engkau memberkati Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.'],
];

// Tasyahud and selawat are distinct rukun but are read consecutively in one sitting.
const tahiyatAkhir = [...tahiyat, ...selawat];
export const readings = { takbir, fatihah, tahiyat, selawat, tahiyatAkhir, salam };

// Share the same Arabic and meanings between the rukun and quick-reference views.
export const postureReadings = {
  rukuk: {
    id: 'tasbihRukuk', title: 'Tasbih rukuk', type: 'Ketika rukuk',
    text: 'Baca tasbih ketika rukuk. Berhenti seketika sehingga tubuh tenang.',
    verses: [['سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ', 'Maha Suci Tuhanku Yang Maha Agung dan segala puji bagi-Nya.']],
    refs: ['esolat', 'zikir'],
  },
  iktidal: {
    id: 'tasmiTahmid', title: 'Tasmi’ dan tahmid', type: 'Bangun daripada rukuk dan iktidal',
    text: 'Bagi solat bersendirian, baca tasmi’ semasa bangun dan tahmid apabila sudah berdiri tegak.',
    verses: [
      ['سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ', 'Allah mendengar orang yang memuji-Nya.', 'Ketika bangun'],
      ['رَبَّنَا لَكَ الْحَمْدُ', 'Wahai Tuhan kami, segala puji bagi-Mu.', 'Setelah tegak'],
    ],
    refs: ['itidal', 'tasbih'],
  },
  sujud: {
    id: 'tasbihSujud', title: 'Tasbih sujud', type: 'Sujud pertama dan kedua',
    text: 'Baca tasbih semasa sujud pertama dan ulang ketika sujud kedua.',
    verses: [['سُبْحَانَ رَبِّيَ الْأَعْلَى', 'Maha Suci Tuhanku Yang Maha Tinggi.']],
    refs: ['tasbih', 'zikir'],
  },
  duduk: {
    id: 'doaDuduk', title: 'Doa antara dua sujud', type: 'Selepas sujud pertama',
    text: 'Baca doa ini semasa duduk antara sujud pertama dengan sujud kedua.',
    verses: [
      ['رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي', 'Tuhanku, ampunkan aku, rahmati aku, cukupkan kekuranganku dan angkatlah darjatku.'],
      ['وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي وَاعْفُ عَنِّي', 'Kurniakan aku rezeki dan petunjuk, berikan aku kesejahteraan serta maafkanlah aku.'],
    ],
    refs: ['duduk'],
  },
};

export const optionalReadings = [
  {
    id: 'iftitah', title: 'Doa iftitah', type: 'Selepas takbiratul ihram',
    text: 'Baca pada awal rakaat pertama sebelum isti‘azah dan al-Fatihah. Ini salah satu lafaz yang boleh dibaca.',
    verses: [
      ['اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا', 'Allah Maha Besar dengan segala kebesaran-Nya. Segala puji yang melimpah bagi Allah. Maha Suci Allah pada waktu pagi dan petang.'],
      ['وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ', 'Aku menghadapkan diriku kepada Pencipta langit dan bumi dengan berpegang pada kebenaran dan berserah diri. Aku bukan daripada golongan yang menyekutukan Allah.'],
      ['إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ', 'Sesungguhnya solatku, ibadahku, hidupku dan matiku untuk Allah, Tuhan sekalian alam.'],
      ['لَا شَرِيكَ لَهُ وَبِذَٰلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ', 'Tiada sekutu bagi-Nya. Demikianlah aku diperintahkan dan aku termasuk dalam kalangan orang Islam.'],
    ],
    refs: ['esolat', 'iftitah'],
  },
  {
    id: 'istiazah', title: 'Isti‘azah', type: 'Sebelum al-Fatihah',
    text: 'Mohon perlindungan Allah sebelum memulakan bacaan al-Quran.',
    verses: [['أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', 'Aku berlindung kepada Allah daripada syaitan yang direjam.']],
    refs: ['istiazah'],
  },
  {
    id: 'amin', title: 'Amin', type: 'Selepas al-Fatihah',
    text: 'Ucapkan amin selepas ayat ketujuh. Amin ialah doa yang dibaca selepas surah itu selesai.',
    verses: [['آمِينَ', 'Ya Allah, perkenankanlah doa kami.']],
    refs: ['amin'],
  },
  {
    id: 'peralihan', title: 'Takbir perpindahan', type: 'Ketika bertukar kedudukan',
    text: 'Contohnya, baca takbir ketika turun untuk rukuk atau sujud. Ketika bangun daripada rukuk, baca tasmi’ seperti dalam panduan iktidal.',
    verses: [takbir],
    refs: ['takbir', 'itidal', 'zikir'],
  },
  postureReadings.rukuk,
  postureReadings.iktidal,
  postureReadings.sujud,
  postureReadings.duduk,
  {
    id: 'tahiyatAwal', title: 'Tahiyat awal', type: 'Rakaat kedua solat 3 atau 4 rakaat',
    text: 'Selepas sujud kedua, duduk dan baca tahiyat serta selawat kepada Nabi. Kemudian bangun untuk rakaat ketiga.',
    verses: [...tahiyat, ['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', 'Ya Allah, limpahkan rahmat kepada Nabi Muhammad.']],
    refs: ['awal', 'tahiyat', 'kaifiat'],
  },
  {
    id: 'qunut', title: 'Doa qunut Subuh', type: 'Iktidal rakaat kedua',
    text: 'Dalam mazhab Syafii, qunut Subuh ialah sunat ab‘ad. Bacalah selepas bangun daripada rukuk pada rakaat kedua, sebelum turun untuk sujud. Ini contoh bagi solat bersendirian.',
    verses: [
      ['اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ وَعَافِنِي فِيمَنْ عَافَيْتَ وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ', 'Ya Allah, masukkan aku dalam kalangan mereka yang Engkau beri petunjuk, kesejahteraan dan perlindungan.'],
      ['وَبَارِكْ لِي فِيمَا أَعْطَيْتَ وَقِنِي شَرَّ مَا قَضَيْتَ', 'Berkatilah segala pemberian-Mu kepadaku dan lindungilah aku daripada keburukan dalam ketetapan-Mu.'],
      ['فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ', 'Sesungguhnya Engkaulah yang menetapkan dan tiada sesiapa dapat menetapkan sesuatu ke atas-Mu.'],
      ['وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ وَلَا يَعِزُّ مَنْ عَادَيْتَ', 'Orang yang Engkau lindungi tidak akan terhina dan orang yang Engkau musuhi tidak akan mulia.'],
      ['تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ', 'Maha Berkat lagi Maha Tinggi Engkau, Tuhan kami. Segala puji bagi-Mu atas ketetapan-Mu.'],
      ['وَأَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ', 'Aku memohon keampunan-Mu dan bertaubat kepada-Mu.'],
      ['وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ', 'Semoga Allah melimpahkan rahmat dan kesejahteraan kepada penghulu kami Nabi Muhammad, nabi yang ummi, serta keluarga dan para sahabat Baginda.'],
    ],
    refs: ['esolat', 'qunut', 'kaifiat'],
  },
];
