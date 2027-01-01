import { passages } from './quran.js';

export const akuIslamUrl = 'https://akuislam.com/blog/ibadah/wirid-doa-selepas-solat/';
export const muftiUrl = 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2310-al-kafi-713-hukum-bangun-dari-solat-fardhu-tanpa-berzikir-dan-doa';

function line(ar, rumi, ms) { return { ar, rumi, ms }; }
function repeat(label, count, ar, rumi, ms) { return { label, count, ar, rumi, ms }; }
function step(id, title, lines, options) { return { id, title, lines, ...options }; }
function quran(ref, title, id = ref) {
  return step(id, title, passages[ref], { ref });
}

const opening = step('istighfar', 'Istighfar', [
  repeat('Istighfar', 3,
    'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
    'Astagfirullahal-‘Adzīm, Allāzī Lā Ilāha Illā Huwal-Ḥayyul-Qayyūm, Wa Atubu Ilaih',
    'Aku memohon ampun kepada Allah Yang Maha Agung. Tiada tuhan selain Dia, Yang Maha Hidup dan mentadbir segala sesuatu. Aku bertaubat kepada-Nya.'),
]);

const kursi = quran('2:255', 'Ayat Kursi');
const tasbih = repeat('Tasbih', 33, 'سُبْحَانَ اللَّهِ', 'Subḥānallāh', 'Maha Suci Allah.');
const tahmid = repeat('Tahmid', 33, 'الْحَمْدُ لِلَّهِ', 'Alḥamdulillāh', 'Segala puji bagi Allah.');
const takbir = repeat('Takbir', 33, 'اللَّهُ أَكْبَرُ', 'Allāhu akbar', 'Allah Maha Besar.');
const tauhid = line(
  'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
  'Lā ilāha illallāhu waḥdahū lā syarīka lah. Lahul-mulku wa lahul-ḥamdu, yuḥyī wa yumītu wa huwa ‘alā kulli syai’in qadīr.',
  'Tiada tuhan selain Allah semata-mata, tanpa sekutu. Milik-Nya segala kerajaan dan pujian. Dia menghidupkan dan mematikan. Dia berkuasa atas segala sesuatu.',
);

// The short sequence follows the five steps in the supplied screenshot.
export const pendek = [
  opening,
  step('salam', 'Memohon kesejahteraan', [
    line('اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      'Allāhumma antas-salām, wa minkas-salām, tabārakta yā żal-jalāli wal-ikrām.',
      'Ya Allah, Engkaulah Yang Maha Sejahtera. Daripada-Mu datangnya kesejahteraan. Maha Berkat Engkau, Pemilik keagungan dan kemuliaan.'),
  ]),
  kursi,
  step('zikir', 'Tasbih, tahmid dan takbir', [tasbih, tahmid, takbir]),
  step('tahlil', 'Tahlil penutup', [
    line('لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      'Lā ilāha illallāhu waḥdahū lā syarīka lah. Lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai’in qadīr.',
      'Tiada tuhan selain Allah Yang Esa, tanpa sekutu. Seluruh kerajaan dan pujian milik-Nya. Dia berkuasa atas segala sesuatu.'),
  ], { note: 'Baca sekali sebagai pelengkap 100 zikir, kemudian teruskan dengan doa.' }),
];

// Step numbering follows the long sequence at akuIslamUrl. Only the opening
// phrase of Ali Imran 19 is included, as indicated in the guide.
export const panjang = [
  opening,
  step('tauhid', 'Pengakuan tauhid', [{ ...tauhid, label: 'Tauhid', count: 3 }]),
  step('perlindungan', 'Perlindungan daripada neraka', [
    repeat('Doa perlindungan', 3, 'اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ', 'Allāhumma ajirnā minan-nār.',
      'Ya Allah, lindungilah kami daripada api neraka.'),
  ], {
    targets: [3, 7],
    note: 'Panduan AkuIslam mencadangkan 7 kali selepas Subuh dan Maghrib. Jika berdoa untuk diri sendiri, boleh sebut “ajirnī” (lindungilah aku).',
  }),
  step('salam', 'Memohon kesejahteraan', [
    line('اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ وَإِلَيْكَ يَعُودُ السَّلَامُ',
      'Allāhumma antas-salām, wa minkas-salām, wa ilaika ya‘ūdus-salām.',
      'Ya Allah, Engkaulah Yang Maha Sejahtera. Kesejahteraan datang daripada-Mu dan kembali kepada-Mu.'),
    line('فَحَيِّنَا رَبَّنَا بِالسَّلَامِ وَأَدْخِلْنَا الْجَنَّةَ دَارَ السَّلَامِ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      'Faḥayyinā rabbanā bis-salām. Wa adkhilnal-jannata dāras-salām. Tabārakta rabbanā wa ta‘ālaita yā żal-jalāli wal-ikrām.',
      'Tuhan kami, hidupkan kami dalam kesejahteraan dan masukkan kami ke syurga, tempat yang sejahtera. Maha Berkat dan Maha Tinggi Engkau, Pemilik keagungan dan kemuliaan.'),
  ], { note: 'Versi panjang ini turut mengandungi doa tambahan.' }),
  step('taawuz', 'Taawuz', [
    line('أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', 'A‘ūżu billāhi minasy-syaiṭānir-rajīm.',
      'Aku memohon perlindungan Allah daripada syaitan yang direjam.'),
  ]),
  quran('1', 'Al-Fatihah'),
  quran('2:163', 'Al-Baqarah 163'),
  kursi,
  quran('2:284', 'Al-Baqarah 284'),
  quran('2:285', 'Al-Baqarah 285'),
  quran('2:286', 'Al-Baqarah 286'),
  quran('3:18', 'Ali Imran 18'),
  quran('3:19', 'Awal ayat 19 Ali Imran'),
  quran('3:26', 'Ali Imran 26'),
  quran('3:27', 'Ali Imran 27'),
  quran('112', 'Al-Ikhlas'),
  quran('113', 'Al-Falaq'),
  quran('114', 'An-Nas'),
  quran('1', 'Al-Fatihah sekali lagi', 'fatihah-ulang'),
  step('mula-tasbih', 'Pembuka tasbih', [
    line('إِلَٰهِي يَا رَبِّي، سُبْحَانَ اللَّهِ', 'Ilāhī yā rabbī, subḥānallāh.',
      'Wahai Tuhanku, Maha Suci Allah.'),
  ], { imam: line('إِلَٰهَنَا يَا رَبَّنَا، سُبْحَانَ اللَّهِ', 'Ilāhanā yā rabbanā, subḥānallāh.',
    'Wahai Tuhan kami, Maha Suci Allah.') }),
  step('tasbih', 'Tasbih', [tasbih]),
  step('mula-tahmid', 'Pembuka tahmid', [
    line('سُبْحَانَ اللَّهِ وَبِحَمْدِهِ دَائِمًا قَائِمًا أَبَدًا، الْحَمْدُ لِلَّهِ',
      'Subḥānallāhi wa biḥamdihī dā’iman qā’iman abadā. Alḥamdulillāh.',
      'Maha Suci Allah. Aku terus bertasbih dan memuji-Nya selama-lamanya. Segala puji bagi Allah.'),
  ]),
  step('tahmid', 'Tahmid', [tahmid]),
  step('mula-takbir', 'Pembuka takbir', [
    line('الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ عَلَىٰ كُلِّ حَالٍ وَنِعْمَةٍ، اللَّهُ أَكْبَرُ',
      'Alḥamdulillāhi rabbil-‘ālamīna ‘alā kulli ḥālin wa ni‘mah. Allāhu akbar.',
      'Pujian bagi Allah, Tuhan sekalian alam, dalam setiap keadaan dan atas setiap nikmat. Allah Maha Besar.'),
  ]),
  step('takbir', 'Takbir', [takbir]),
  step('penutup', 'Penutup wirid', [
    line('اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا',
      'Allāhu akbaru kabīrā, wal-ḥamdu lillāhi kaṡīrā, wa subḥānallāhi bukratan wa aṣīlā.',
      'Allah Maha Besar. Segala pujian yang banyak bagi Allah. Maha Suci Allah pada pagi dan petang.'),
    tauhid,
    line('وَإِلَيْهِ الْمَصِيرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
      'Wa ilaihil-maṣīr. Wa lā ḥaula wa lā quwwata illā billāhil-‘aliyyil-‘aẓīm. Astaghfirullāhal-‘aẓīm.',
      'Kepada-Nya kami kembali. Tiada daya dan kekuatan kecuali dengan pertolongan Allah Yang Maha Tinggi, Maha Agung. Aku memohon ampun kepada Allah Yang Maha Agung.'),
  ]),
];

export const sequences = { pendek, panjang };
