import { readings } from '../guide/recitations.js';

// Makna ringkas dan panduan Rumi dipecahkan mengikut potongan bacaan.
function verse(ar, rumi, ms) { return { ar, rumi, ms }; }

const fatihahRumi = [
  'Bismillāhir-raḥmānir-raḥīm.',
  'Al-ḥamdu lillāhi rabbil-‘ālamīn.',
  'Ar-raḥmānir-raḥīm.',
  'Māliki yaumid-dīn.',
  'Iyyāka na‘budu wa iyyāka nasta‘īn.',
  'Ihdinaṣ-ṣirāṭal-mustaqīm.',
  'Ṣirāṭallażīna an‘amta ‘alaihim, ghairil-maghḍūbi ‘alaihim wa laḍ-ḍāllīn.',
];

export const passages = {
  '1': readings.fatihah.map(([ar, ms], i) => verse(ar, fatihahRumi[i], ms)),
  '2:163': [
    verse('وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ',
      'Wa ilāhukum ilāhun wāḥid. Lā ilāha illā huwar-raḥmānur-raḥīm.',
      'Tuhan kamu ialah Tuhan Yang Esa. Tiada tuhan selain Dia, Yang Maha Pemurah, Maha Penyayang.'),
  ],
  '2:255': [
    verse('اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
      'Allāhu lā ilāha illā huwal-ḥayyul-qayyūm. Lā ta’khużuhū sinatun wa lā naum.',
      'Allah, tiada tuhan selain Dia. Dia sentiasa hidup dan mentadbir segala sesuatu. Dia tidak mengantuk dan tidak tidur.'),
    verse('لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ',
      'Lahū mā fis-samāwāti wa mā fil-arḍ. Man żallażī yasyfa‘u ‘indahū illā bi’iżnih.',
      'Segala yang di langit dan di bumi milik-Nya. Siapakah yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya?'),
    verse('يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ',
      'Ya‘lamu mā baina aidīhim wa mā khalfahum. Wa lā yuḥīṭūna bisyai’in min ‘ilmihī illā bimā syā’.',
      'Dia mengetahui apa yang di hadapan dan di belakang mereka. Mereka hanya mengetahui daripada ilmu-Nya apa yang Dia kehendaki.'),
    verse('وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
      'Wasi‘a kursiyyuhus-samāwāti wal-arḍ. Wa lā ya’ūduhū ḥifẓuhumā. Wa huwal-‘aliyyul-‘aẓīm.',
      'Kursi-Nya meliputi langit dan bumi. Memelihara kedua-duanya tidak membebankan-Nya. Dialah Yang Maha Tinggi, Maha Agung.'),
  ],
  '2:284': [
    verse('لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَإِنْ تُبْدُوا مَا فِي أَنْفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُمْ بِهِ اللَّهُ',
      'Lillāhi mā fis-samāwāti wa mā fil-arḍ. Wa in tubdū mā fī anfusikum au tukhfūhu yuḥāsibkum bihillāh.',
      'Segala yang di langit dan di bumi milik Allah. Apa yang kamu nyatakan atau sembunyikan dalam hati akan dihisab oleh Allah.'),
    verse('فَيَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      'Fayaghfiru liman yasyā’u wa yu‘ażżibu man yasyā’. Wallāhu ‘alā kulli syai’in qadīr.',
      'Dia mengampuni dan mengazab sesiapa yang dikehendaki-Nya. Allah berkuasa atas segala sesuatu.'),
  ],
  '2:285': [
    verse('آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ',
      'Āmanar-rasūlu bimā unzila ilaihi min rabbihī wal-mu’minūn. Kullun āmana billāhi wa malā’ikatihī wa kutubihī wa rusulih.',
      'Rasul dan orang beriman mempercayai wahyu yang diturunkan kepadanya oleh Tuhannya. Semuanya beriman kepada Allah, malaikat, kitab dan rasul-Nya.'),
    verse('لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ',
      'Lā nufarriqu baina aḥadin min rusulih. Wa qālū sami‘nā wa aṭa‘nā. Ghufrānaka rabbanā wa ilaikal-maṣīr.',
      'Kami tidak membezakan seorang pun antara rasul-Nya. Mereka berkata, “Kami dengar dan kami taat. Ampunilah kami, wahai Tuhan kami. Kepada-Mu kami kembali.”'),
  ],
  '2:286': [
    verse('لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
      'Lā yukallifullāhu nafsan illā wus‘ahā. Lahā mā kasabat wa ‘alaihā maktasabat.',
      'Allah hanya membebani seseorang mengikut kemampuannya. Dia mendapat ganjaran atas kebaikan dan menanggung akibat keburukannya.'),
    verse('رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا',
      'Rabbanā lā tu’ākhiżnā in nasīnā au akhṭa’nā. Rabbanā wa lā taḥmil ‘alainā iṣran kamā ḥamaltahū ‘alallażīna min qablinā.',
      'Wahai Tuhan kami, jangan hukum kami jika kami terlupa atau tersilap. Jangan pikulkan kepada kami beban berat seperti yang Engkau pikulkan kepada umat terdahulu.'),
    verse('رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
      'Rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih. Wa‘fu ‘annā waghfir lanā warḥamnā. Anta maulānā fanṣurnā ‘alal-qaumil-kāfirīn.',
      'Tuhan kami, jangan bebankan kami dengan sesuatu di luar kemampuan kami. Maafkan, ampuni dan rahmati kami. Engkaulah Pelindung kami, maka bantulah kami menghadapi kaum yang kafir.'),
  ],
  '3:18': [
    verse('شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ',
      'Syahidallāhu annahū lā ilāha illā huwa wal-malā’ikatu wa ulul-‘ilmi qā’iman bil-qisṭ. Lā ilāha illā huwal-‘azīzul-ḥakīm.',
      'Allah bersaksi bahawa tiada tuhan selain Dia, yang menegakkan keadilan. Para malaikat dan orang berilmu turut bersaksi. Tiada tuhan selain Dia, Yang Maha Perkasa, Maha Bijaksana.'),
  ],
  '3:19': [
    verse('إِنَّ الدِّينَ عِنْدَ اللَّهِ الْإِسْلَامُ',
      'Innad-dīna ‘indallāhil-islām.',
      'Sesungguhnya agama di sisi Allah ialah Islam.'),
  ],
  '3:26': [
    verse('قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ',
      'Qulillāhumma mālikal-mulki tu’til-mulka man tasyā’u wa tanzi‘ul-mulka mimman tasyā’.',
      'Katakanlah, “Ya Allah, Pemilik segala kerajaan. Engkau mengurniakan kekuasaan kepada sesiapa yang Engkau kehendaki dan menariknya daripada sesiapa yang Engkau kehendaki.'),
    verse('وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
      'Wa tu‘izzu man tasyā’u wa tużillu man tasyā’. Biyadikal-khair. Innaka ‘alā kulli syai’in qadīr.',
      'Engkau memuliakan atau merendahkan sesiapa yang Engkau kehendaki. Segala kebaikan di tangan-Mu. Engkau berkuasa atas segala sesuatu.”'),
  ],
  '3:27': [
    verse('تُولِجُ اللَّيْلَ فِي النَّهَارِ وَتُولِجُ النَّهَارَ فِي اللَّيْلِ ۖ وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ ۖ وَتَرْزُقُ مَنْ تَشَاءُ بِغَيْرِ حِسَابٍ',
      'Tūlijul-laila fin-nahāri wa tūlijun-nahāra fil-lail. Wa tukhrijul-ḥayya minal-mayyiti wa tukhrijul-mayyita minal-ḥayy. Wa tarzuqu man tasyā’u bighairi ḥisāb.',
      'Engkau memasukkan malam ke dalam siang dan siang ke dalam malam. Engkau mengeluarkan yang hidup daripada yang mati dan yang mati daripada yang hidup. Engkau memberi rezeki tanpa batas kepada sesiapa yang Engkau kehendaki.'),
  ],
  '112': [
    verse('قُلْ هُوَ اللَّهُ أَحَدٌ ۝١ اللَّهُ الصَّمَدُ ۝٢ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝٣ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ۝٤',
      'Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakun lahū kufuwan aḥad.',
      'Katakanlah, “Dialah Allah Yang Esa. Allah tempat semua bergantung. Dia tidak beranak dan tidak diperanakkan. Tiada sesiapa pun yang setara dengan-Nya.”'),
  ],
  '113': [
    verse('قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝١ مِنْ شَرِّ مَا خَلَقَ ۝٢ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝٣ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝٤ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝٥',
      'Qul a‘ūżu birabbil-falaq. Min syarri mā khalaq. Wa min syarri ghāsiqin iżā waqab. Wa min syarrin-naffāṡāti fil-‘uqad. Wa min syarri ḥāsidin iżā ḥasad.',
      'Katakanlah, “Aku berlindung kepada Tuhan yang menerbitkan fajar daripada kejahatan ciptaan-Nya, daripada kegelapan malam apabila tiba, daripada kejahatan peniup pada simpulan dan daripada pendengki apabila dia dengki.”'),
  ],
  '114': [
    verse('قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝١ مَلِكِ النَّاسِ ۝٢ إِلَٰهِ النَّاسِ ۝٣ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝٤ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝٥ مِنَ الْجِنَّةِ وَالنَّاسِ ۝٦',
      'Qul a‘ūżu birabbin-nās. Malikin-nās. Ilāhin-nās. Min syarril-waswāsil-khannās. Allażī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.',
      'Katakanlah, “Aku berlindung kepada Tuhan manusia, Raja manusia, sembahan manusia, daripada kejahatan pembisik yang berundur, yang membisikkan ke dalam dada manusia, daripada kalangan jin dan manusia.”'),
  ],
};
