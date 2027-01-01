// The PDF viewer counts the cover as page 1. Printed numbers start later.
const qiamPage = (page) => ({
  title: `JAKIM · Panduan Qiamullail (PDF, halaman ${page})`,
  url: `https://www.islam.gov.my/images/ePenerbitan/Panduan_Qiamullail_JAKIM.pdf#page=${page}`,
});

export const sources = {
  jenHTAR: {
    title: 'HTAR Klang · Panduan ringkas solat jenazah (PDF)',
    url: 'https://jknselangor.moh.gov.my/htar/images/pdf/UHEI/kematian.pdf#page=2',
  },
  jenYadim: {
    title: 'YADIM · Cara sembahyang jenazah (PDF, halaman 150–151)',
    url: 'https://www.yadim.com.my/v2/wp-content/uploads/2024/09/modul-pemantapan-pelaksanaan-fardu-ain.pdf#page=150',
  },
  jenMufti: {
    title: 'Mufti Selangor · Rukun dan tatacara solat jenazah',
    url: 'https://www.muftiselangor.gov.my/taudhih/104-taudhih-al-hukmi-tatacara-masbuq-bagi-solat-jenazah/',
  },
  syaratMusafir: {
    title: 'Mufti Selangor · Syarat qasar dan jamak',
    url: 'https://www.muftiselangor.gov.my/taudhih/98-taudhih-al-hukmi-hukum-orang-yang-solat-qasar-dan-jamak/',
  },
  tempohMusafir: {
    title: 'Mufti WP · Al-Kafi 255, tempoh bermusafir',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/1364-al-kafi-255-maksud-musafir-mukim-dan-bermastautin-serta-berapa-hari-boleh-jamak-qasar?templateStyle=15',
  },
  niatMusafir: {
    title: 'Mufti WP · Irsyad Hukum 953, bila perlu berniat',
    url: 'https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/6572-irsyad-al-hukum-siri-ke-953-bolehkah-membatalkan-solat-kerana-terlupa-niat-jamak-dan-qasar-ketika-takbiratul-ihram',
  },
  tertibJamak: {
    title: 'Mufti WP · Irsyad Hukum 875, tertib jamak',
    url: 'https://www.muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-umum-cat/6059-irsyad-hukum-siri-ke-875-susunan-tertib-solat-ketika-solat-jamak',
  },
  lafazMusafir: {
    title: 'Jabatan Urusan Haji Brunei · Niat qasar dan jamak (PDF, halaman 72–76)',
    url: 'https://www.juh.gov.bn/SiteCollectionDocuments/muat%20turun/Sukatan%20Pelajaran%20Bimbingan%20Haji.pdf#page=72',
  },
  rawatibSalam: {
    title: 'Mufti WP · Al-Kafi 1843, solat sunat empat rakaat',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/5052-al-kafi-1843-bolehkah-solat-sunat-4-rakaat-1-salam',
  },
  sempadan: {
    title: 'MKN · Syarat perjalanan untuk jamak dan qasar',
    url: 'https://www.mkn.gov.my/web/ms/2022/04/28/perkongsian-ilmiah-syarat-syarat-perjalanan-yang-diharuskan-solat-jama-qasar/',
  },
  rukun: {
    title: 'JAKIM · e-Muallaf, Solat',
    url: 'https://emuallaf.islam.gov.my/papar_maklumat.php?ID=23',
  },
  esolat: {
    title: 'JAKIM · e-Solat, Panduan & Bacaan',
    url: 'https://www.e-solat.gov.my/index.php?pageId=33&siteId=25',
  },
  qiamTahajud: qiamPage(17),
  qiamHajat: qiamPage(20),
  qiamTaubat: qiamPage(22),
  qiamWitir: qiamPage(32),
  tahiyatLengkap: {
    title: 'YADIM · Tahiyat akhir dan selawat (PDF, halaman 46)',
    url: 'https://www.yadim.com.my/v2/wp-content/uploads/2024/11/Klinik-Solat-YADIM-BAHASA-MELAYU-UTK-RUJUKAN-2024.pdf#page=46',
  },
  niatDhuha: {
    title: 'Mufti Pahang · Panduan solat sunat Dhuha',
    url: 'https://mufti.pahang.gov.my/panduan/panduan-solat-sunat-dhuha',
  },
  niatRawatib: {
    title: 'Jabatan Urusan Haji Brunei · Niat Rawatib (PDF, halaman 71)',
    url: 'https://www.juh.gov.bn/SiteCollectionDocuments/muat%20turun/Sukatan%20Pelajaran%20Bimbingan%20Haji.pdf#page=71',
  },
  doaSujud: {
    title: 'Mufti WP · Hukum berdoa ketika sujud terakhir',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/1658-hukum-berdoa-ketika-sujud-yang-terakhir?templateStyle=17',
  },
  doaAmpun: {
    title: 'Mufti WP · Al-Kafi 1515, doa ketika sujud',
    url: 'https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3965-al-kafi-1515-hukum-imam-memanjangkan-sujud-dan-bacaan-yang-boleh-dibaca-ketikanya-2',
  },
  muslim483: {
    title: 'Sahih Muslim 483 · Doa memohon keampunan',
    url: 'https://sunnah.com/muslim:483',
  },
  doaYunus: {
    title: 'Mufti WP · Irsyad Hukum 340, doa Nabi Yunus dalam sujud',
    url: 'https://muftiwp.gov.my/ms/artikel/irsyad-hukum/umum/3844-irsyad-al-fatwa-siri-ke-340-hukum-membaca-al-quran-di-dalam-sujud',
  },
  kaifiat: {
    title: 'YADIM · Klinik Solat (PDF)',
    url: 'https://www.yadim.com.my/v2/wp-content/uploads/2024/11/Klinik-Solat-YADIM-BAHASA-MELAYU-UTK-RUJUKAN-2024.pdf',
  },
  qauli: {
    title: 'Mufti Selangor · Rukun qawli',
    url: 'https://www.muftiselangor.gov.my/taudhih/109-taudhih-al-hukmi-hukum-berkaitan-rukun-qawli/',
  },
  fatihah: {
    title: 'PLANMalaysia · Surah al-Fatihah, ayat 1–7',
    url: 'https://app.planmalaysia.gov.my/quran/index.cfm',
  },
  niat: {
    title: 'Mufti WP · Al-Kafi 692, niat solat',
    url: 'https://www.muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/2249-al-kafi-692-adakah-memadai-niat-solat-sahaja-aku-solat-fardu-zuhur?templateStyle=16',
  },
  surah: {
    title: 'Mufti WP · Al-Kafi 691, bacaan selepas al-Fatihah',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2214-al-kafi-691-hukum-membaca-surah-pada-rakaat-ketiga-dan-keempat?templateStyle=17',
  },
  zikir: {
    title: 'Mufti WP · Al-Kafi 1540, tasbih rukuk dan sujud',
    url: 'https://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/4017-al-kafi-1540-hukum-membaca-bacaan-rukuk-ketika-sujud-atau-sebaliknya',
  },
  tasbih: {
    title: 'Sahih Muslim 772 · Tasbih dan iktidal',
    url: 'https://sunnah.com/muslim:772',
  },
  itidal: {
    title: 'Mufti Selangor · Tasmi’ dan tahmid',
    url: 'https://www.muftiselangor.gov.my/taudhih/3-taudhih-al-hukmi-bacaan-tasmi-dan-tahmid-dalam-solat-berjemaah/',
  },
  sujud: {
    title: 'Mufti WP · Al-Kafi 1261, anggota sujud',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3408-al-kafi-1261-adakah-hidung-termasuk-dalam-anggota-sujud',
  },
  duduk: {
    title: 'Mufti WP · Al-Kafi 1102, doa antara dua sujud',
    url: 'https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3113-al-kafi-1102-benarkah-bacaan-wa-afini-dan-wa-fu-anni-tidak-wujud-semasa-duduk-antara-dua-sujud',
  },
  awal: {
    title: 'Mufti Selangor · Tahiyat awal dan selawat',
    url: 'https://emusykil.muftiselangor.gov.my/index.php/site/jawapan?id=8144',
  },
  akhir: {
    title: 'Mufti WP · Al-Kafi 961, bacaan tahiyat',
    url: 'https://muftiwp.gov.my/ar/artikel/al-kafi-li-al-fatawi/2879-al-kafi-961-berapakah-tasydid-pada-tahiyyat-atau-tasyahhud',
  },
  tahiyat: {
    title: 'Sahih Muslim 403a · Tasyahud',
    url: 'https://sunnah.com/muslim:403a',
  },
  selawat: {
    title: 'Mufti WP · Al-Kafi 408, selawat dalam solat',
    url: 'https://muftiwp.gov.my/ar/artikel/al-kafi-li-al-fatawi/1269-al-kafi-408-selawat-kepada-nabi-nabi-dalam-solat?templateStyle=15',
  },
  ibrahim: {
    title: 'Sahih al-Bukhari 3370 · Selawat',
    url: 'https://sunnah.com/bukhari:3370',
  },
  salam: {
    title: 'Mufti WP · Al-Kafi 1436, lafaz salam',
    url: 'https://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/3816-al-kafi-1436-hukum-memberi-salam-yang-pertama-dua-kali',
  },
  iftitah: {
    title: 'Mufti WP · Al-Kafi 1117, doa iftitah',
    url: 'https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3135-al-kafi-1117-doa-iftitah-dalam-solat-solat-sunat',
  },
  istiazah: {
    title: 'Mufti WP · Al-Kafi 782, isti‘azah',
    url: 'https://www.muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/2518-al-kafi-782-hukum-mengucap-istiazah-sebelum-membaca-surah-al-fatihah-dalam-solat',
  },
  amin: {
    title: 'Mufti WP · Al-Kafi 540, bacaan amin',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/1006-al-kafi-540-bacaan-amin-selepas-al-fatihah',
  },
  takbir: {
    title: 'Mufti WP · Al-Kafi 1585, takbir perpindahan',
    url: 'https://www.muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/4140-al-kafi-1585-adakah-perlu-mengangkat-takbir-ketika-hendak-rukuk-dan-i-tidal',
  },
  qunut: {
    title: 'Mufti WP · Al-Kafi 1775, qunut Subuh',
    url: 'https://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/4712-al-kafi-1775-imam-does-not-recite-qunut-in-subh-prayer-is-it-permissible-for-the-ma-mum-to-recite-it',
  },
  waktuDhuha: {
    title: 'Mufti WP · Al-Kafi 1255, waktu Dhuha',
    url: 'https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3384-al-kafi-1255',
  },
  dhuha: {
    title: 'Mufti WP · Al-Kafi 1327, rakaat Dhuha',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/3584-al-kafi-1327-hukum-majikan-mengarahkan-staf-mendirikan-solat-dhuha-berjemaah-seminggu-sekali',
  },
  tahajud: {
    title: 'Mufti WP · Al-Kafi 793, cara bertahajud',
    url: 'https://muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2543-al-kafi-793-maksud-tahajjud-dan-cara-melakukannya',
  },
  taubat: {
    title: 'Mufti WP · Al-Kafi 651, solat Taubat',
    url: 'https://muftiwp.gov.my/en/artikel/al-kafi-li-al-fatawi/725-al-kafi-651-tatacara-solat-sunat-taubat',
  },
  waktuWitir: {
    title: 'Mufti WP · Irsyad Ramadan 108, waktu Witir',
    url: 'https://www.muftiwp.gov.my/ms/artikel/irsyad-hukum/edisi-ramadhan/2466-irsyad-al-fatwa-khas-ramadhan-siri-ke-108-bolehkah-solat-terawih-dan-witir-selepas-solat-jamak-taqdim-maghrib-isyak',
  },
  witir: {
    title: 'Mufti WP · Irsyad Ramadan 254, niat Witir',
    url: 'https://muftiwp.gov.my/ms/artikel/irsyad-hukum/edisi-ramadhan/5873-irsyad-hukum-edisi-khas-ramadan-siri-ke-254-cara-berniat-bagi-dua-rakaat-pertama-solat-witir-yang-dilakukan-dengan-dua-salam',
  },
  rawatib: {
    title: 'Mufti WP · Al-Kafi 1029, solat Rawatib',
    url: 'https://www.muftiwp.gov.my/ms/artikel/al-kafi-li-al-fatawi/2993-al-kafi-1029-solat',
  },
};
