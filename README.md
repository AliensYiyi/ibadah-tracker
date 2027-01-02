# Ibadah Tracker

Aplikasi mudah alih untuk menyemak waktu solat, membaca doa harian serta merekod solat, bacaan al-Quran dan zikir.

## Cara jalankan dalam VS Code

1. Buka folder `ibadah-tracker` dalam VS Code.
2. Buka terminal VS Code melalui menu **Terminal > New Terminal**.
3. Jalankan kedua-dua arahan ini.

```bash
npm install
npm run dev
```

4. Buka alamat yang diberikan oleh Vite, biasanya `http://localhost:5173`.

## Utama

- Tandakan solat terus pada lima kotak di **Utama**. Tab **Solat** menggunakan rekod yang sama.
- Tekan ikon tarikh di sebelah kanan untuk menukar tarikh rekod. Tekan **Hari ini** untuk kembali. Jadual waktu solat sentiasa mengikut hari semasa di Malaysia.
- Tarikh Hijrah di sebelah tarikh Masihi mengikut tarikh rekod yang dipilih. Kedua-duanya bertukar bersama pada tengah malam mengikut jam peranti apabila melihat hari ini.
- Tekan **Kalendar** untuk melihat tarikh yang dipilih. **Baki qada** membuka tarikh tertunggak paling awal dan **Qada hari ini** membuka kaunter untuk merekod qada. Apabila memilih tarikh lama, kaunter itu mengikut tarikh pilihan.
- Tekan **Wirid & Doa** atau **Kaifiat Solat** untuk membuka panduan. Tekan **Al-Quran** atau **Zikir** untuk mengemas kini rekod pada tarikh itu. Tekan **Doa Harian** untuk membuka koleksi bacaan.

### Waktu solat

- Tekan **Pilih kawasan** untuk mencari nama daerah atau kod zon. Anda juga boleh menapis senarai mengikut negeri. Contohnya, carian Tangkak memaparkan JHR04 dan carian Jasin memaparkan MLK01.
- Tekan **Guna lokasi** untuk meminta lokasi semasa sekali. Benarkan akses, semak daerah dan tekan **Guna zon ini**. Semak dengan teliti jika berada di sempadan daerah, pulau atau tanah tinggi. Jika lokasi disekat atau peta gagal dimuatkan, gunakan carian manual.
- Tekan nama negeri dan kod zon untuk menyemak senarai daerah atau menukar kawasan. Aplikasi mengingati pilihan terakhir dan tidak menjejak pergerakan di latar belakang.
- Jadual menggunakan format 24 jam mengikut waktu Malaysia. Kad sentiasa menunjukkan hari ini walaupun tarikh rekod diubah. Syuruk hanya sebagai rujukan. Selepas Isyak, aplikasi memaparkan Subuh esok jika data esok tersedia.
- Latar kad berubah mengikut waktu semasa zon pilihan. Fajar bermula pada Subuh, pagi pada Syuruk, tengah hari pada Zohor, petang pada Asar, senja pada Maghrib dan malam pada Isyak hingga Subuh berikutnya. Semasa jadual belum tersedia, latar sahaja menggunakan tema cerah dari 07:00 hingga sebelum 19:00 MYT dan tema malam pada waktu lain.

### Sumber dan simpanan

Tarikh Hijrah menggunakan medan `hijri` daripada respons tahunan e-Solat JAKIM apabila tersedia. Aplikasi juga menyimpan padanan [takwim Malaysia 2026](https://www.e-solat.gov.my/portalassets/files/Takwim%20Hijri%20Miladi%202026.pdf) dan [takwim e-Solat 2027](https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&zone=JHR04&period=year) untuk kegunaan luar talian tanpa pemilihan zon. Bagi tarikh di luar liputan, simbol **≈** menunjukkan anggaran kalendar Islam pelayar yang mungkin berbeza daripada takwim Malaysia. Arahan `npm run sync:jakim` turut mengemas kini padanan Hijrah jika data setahun penuh tersedia.

Senarai 69 zon mengikut [direktori e-Solat JAKIM](https://www.e-solat.gov.my/index.php?pageId=50&siteId=24) pada 1 Januari 2027. Aplikasi meminta [takwim tahunan JAKIM](https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&zone=JHR04&period=year) mengikut kod zon dan menyemak tarikh sebelum memaparkan waktu. Jadual yang sah disimpan pada peranti dan digunakan semula selama 24 jam sebelum cubaan kemas kini. Salinan lama hanya digunakan jika masih merangkumi tarikh dan zon yang betul.

Jika pelayar gagal membaca API JAKIM, aplikasi menyemak salinan takwim JAKIM yang ada dalam binaan. Salinan 2027 disertakan untuk JHR01, JHR02, JHR03, JHR04, KTN01, SGR01 dan WLY01. Jika tiada salinan yang sah, aplikasi mencuba [Waktu Solat API](https://api.waktusolat.app/), perkhidmatan pihak ketiga yang menggunakan data JAKIM. Kad menyatakan sumber yang digunakan. Jika semua cubaan gagal, tekan **Cuba lagi** atau buka pautan e-Solat.

Koordinat GPS dipadankan pada peranti dengan peta daerah [mptwaktusolat/jakim.geojson](https://github.com/mptwaktusolat/jakim.geojson) di bawah lesen [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Peta dimuat turun daripada GitHub atau jsDelivr apabila diperlukan. Aplikasi tidak menyimpan koordinat atau menghantarnya kepada perkhidmatan peta dan waktu solat. Kod zon dan jadual disimpan dalam pelayar, berasingan daripada rekod ibadah.

### Kemas kini pilihan untuk GitHub Pages

Workflow `.github/workflows/deploy.yml` menjalankan ujian, membina aplikasi dan menerbitkan folder `dist` setiap kali perubahan dihantar ke cabang `main`. Dalam repositori GitHub, buka **Settings > Pages** dan pilih **GitHub Actions** sebagai sumber penerbitan. Workflow juga boleh dijalankan melalui **Actions > Deploy to GitHub Pages > Run workflow**. Fail `.env` tidak dimuat naik; aplikasi boleh digunakan dengan simpanan pada peranti tanpa konfigurasi Supabase.

Jalankan `npm run sync:jakim` dengan Node.js 20 atau lebih baharu untuk memuat turun salinan takwim tahun semasa bagi semua zon apabila internet tersedia. Untuk zon tertentu sahaja, gunakan `npm run sync:jakim -- JHR04 MLK01`. Skrip hanya menggantikan fail bagi zon yang menerima setahun penuh data sah. Semak perubahan kod zon JAKIM apabila tahun bertukar.

Jalankan `npm run build` untuk menyediakan folder `dist` bagi pengehosan statik. Laluan aset relatif menyokong subfolder GitHub Pages. Gunakan HTTPS pada iPhone untuk akses lokasi. Akses melalui alamat HTTP rangkaian tempatan boleh menggunakan pilihan manual.

## Al-Quran

Buka tab **Al-Quran** atau tekan kad Al-Quran pada Utama. Kali pertama, pilih surah dan ayat terakhir yang sudah dibaca, kemudian tekan **Simpan kedudukan**. Jika baru bermula, pilih **Saya baru mula**. Kedudukan awal tidak menambah bacaan harian.

- **Sambung baca** membuka ayat seterusnya di Quran.com dalam Bahasa Melayu. **Buka semula** membawa anda ke ayat terakhir. Misalnya, selepas Al-Baqarah 255, [sambungan bermula pada ayat 256](https://quran.com/ms/2/256). Selepas membaca, kembali ke aplikasi dan rekodkan jumlah ayat. Membuka pautan sahaja tidak merekodkan bacaan.
- **Tambah bacaan khatam** menerima jumlah ayat yang baru dibaca. Taip angka atau tekan + dan −. Semak julat ayat dan tekan **Simpan**. Kiraan bersambung antara surah dan berhenti di An-Nas ayat 6. Tekan **Ubah** untuk membetulkan kedudukan atau memulakan khatam baharu.
- **Bacaan harian** meliputi Yasin, Al-Mulk, Al-Waqi‘ah dan Al-Kahfi. Tekan nama surah untuk membaca dan mencatat sebahagian atau keseluruhannya. Pilih **Hingga akhir surah** untuk mengisi baki. Bacaan harian bermula semula setiap hari.
- Jika giliran khatam masih di Al-Baqarah, membaca Yasin menambah jumlah harian sahaja. Apabila giliran khatam sudah di Yasin ayat 11, bacaan Yasin 1–83 pada hari baharu boleh menyambung khatam sebanyak 73 ayat. Nyahpilih **Turut sambung khatam** untuk merekodkannya sebagai bacaan harian sahaja. Bacaan terdahulu tidak digunakan sebagai kredit untuk giliran akan datang.
- **Streak bacaan** mengira hari berturut-turut dengan sekurang-kurangnya satu ayat atau muka surat direkodkan. Beberapa sesi pada tarikh yang sama dikira satu hari. Streak semalam kekal sehingga hari ini berakhir. Catatan dan penetapan kedudukan sahaja tidak menambah streak.
- Tarikh di atas menentukan hari yang menerima rekod. Kedudukan khatam sentiasa mengikut turutan simpanan terkini. Buka tarikh simpanan terakhir untuk membatalkannya. Rekod muka surat lama dan catatan kekal tersedia di bawah **Catatan dan muka surat**.

Indeks 114 surah dan 6,236 ayat berdasarkan [metadata AlQuran Cloud](https://api.alquran.cloud/v1/surah). Rekod disimpan pada peranti. Pautan bacaan memerlukan internet dan tiada penyegerakan automatik dengan Quran.com.

## Solat dan kalendar

- Tekan nama waktu atau kotak di sebelahnya untuk menanda solat fardu. Tarikh yang dipilih menentukan rekod yang disunting.
- Tekan **Kalendar** untuk bertukar antara paparan minggu dan bulan. Pilih tarikh bertanda jingga untuk melihat waktu yang masih berbaki.
- Tekan angka baki di bawah nama waktu untuk membuka tarikh tertunggak yang paling awal. Tekan **Catat qada hari ini** dan tambah jumlah qada bagi waktu berkenaan.
- Setiap qada mengurangkan baki waktu yang sama, bermula dengan tarikh paling awal. Kiraan tidak boleh menjadi negatif dan lebihan qada tidak dibawa ke hari akan datang.
- Selepas tengah malam mengikut waktu peranti, setiap kotak kosong menambah satu waktu pada baki. Hari tanpa rekod menambah lima waktu, walaupun aplikasi tidak dibuka.
- Streak ialah bilangan hari berturut-turut dengan kelima-lima solat fardu ditanda. Jika hari ini belum lengkap, streak semalam kekal sehingga hari ini berakhir. Qada tidak mengubah streak.
- Tarikh mula diambil daripada rekod tersimpan paling awal atau tarikh pertama aplikasi dibuka. Pilih **Kiraan sejak** di bawah tab Solat untuk membetulkannya tanpa memadam rekod lama.

Rekod disimpan dalam pelayar pada peranti ini. Data belum disegerakkan dengan peranti lain. Jalankan `npm test` untuk menyemak logik kalendar, streak dan qada.

## Kaifiat Solat

Tekan **Kaifiat Solat** pada tab **Utama** atau **Solat**. Membuka panduan tidak mengubah rekod, baki qada atau streak.

- **13 Rukun** memaparkan panduan solat bersendirian mengikut mazhab Syafii. Pilih waktu dari Subuh hingga Isyak untuk melihat contoh lafaz niat, bilangan rakaat dan panduan tahiyat. Niat dibuat di hati semasa takbiratul ihram.
- **Bacaan sunat** memuatkan sepuluh bacaan termasuk doa iftitah, tasbih rukuk dan sujud, tahiyat awal serta qunut Subuh. Gunakan **Besarkan tulisan Arab** atau **Buka semua** untuk membaca.
- **Solat sunat** meliputi Dhuha, Tahajud, Taubat, Hajat, Witir dan Rawatib. Pilih Qabliyah atau Ba‘diyah dan waktu yang sesuai untuk melihat contoh lafaz niat Arab berserta maksud Melayu.
- **Solat jenazah** memaparkan panduan empat takbir untuk satu jenazah dewasa. Pilih jantina jenazah dan peranan anda.
- **Jamak & Qasar** menyediakan panduan mengikut pilihan solat, pasangan waktu dan cara pelaksanaan.

**Tahiyat akhir** merangkumi tasyahud dan selawat Ibrahimiyyah dalam satu bacaan. Selawat ialah rukun yang berasingan dan cukup dibaca sekali. Panduan Taubat dan Hajat menyertakan contoh doa pilihan dalam langkah sujud terakhir. Doa juga boleh dibaca dalam sujud lain.

Setiap bacaan Arab disertakan maksud ringkas yang ditulis untuk aplikasi ini. Tekan **Rujukan** untuk menyemak sumber termasuk e-Muallaf dan e-Solat JAKIM, Panduan Qiamullail JAKIM serta huraian daripada pejabat mufti. Nombor halaman PDF mengira kulit buku sebagai halaman pertama. Pautan sumber memerlukan sambungan internet.

## Doa Harian

Buka **Doa Harian** dari Utama atau menu bawah. Tab ini menggantikan Puasa. Rekod puasa lama kekal dalam storan pelayar.

- Cari mengikut aktiviti, kategori atau sebahagian bacaan. Taip **wajaalna** untuk mencari Surah Yasin ayat 9.
- Tekan bacaan untuk melihat tulisan Arab, lafaz Rumi, maksud Melayu dan pautan sumber. Tekan **Arab A+** untuk membesarkan tulisan atau **Rumi** untuk menyembunyikan dan memaparkan ejaan Rumi.
- Tekan ikon penanda dan pilih **Disimpan** untuk melihat koleksi peribadi pada peranti itu. Membuka atau menyimpan bacaan tidak mengubah rekod ibadah harian.

Teks bacaan disertakan dalam aplikasi. Pautan rujukan ke Quran.com dan Sunnah.com memerlukan internet. Maksud Melayu diringkaskan untuk memudahkan pemahaman.

## Zikir harian

- Tekan nama zikir di atas kaunter untuk melihat **Senarai zikir**. Pilih satu bacaan atau gunakan **Tambah zikir sendiri**.
- Tekan bulatan **Tekan +1** untuk setiap bacaan. Jika sudah membaca beberapa kali, masukkan bilangan itu dalam **Bilangan dibaca** dan tekan **+ Tambah**. Contohnya, 10 bacaan baharu akan menambah kiraan sedia ada sebanyak 10.
- Tekan **Sasaran** untuk menukar sasaran peribadi bagi zikir dan tarikh pilihan. Kiraan boleh melebihi sasaran. **Tolak** dan **Reset** hanya mengubah bacaan yang dicatat sendiri untuk zikir itu.
- Kaunter dalam wirid pendek dan panjang menambah jumlah harian mengikut jenis zikir pada tarikh yang dipilih. Betulkan kesilapan dengan butang **−** dalam sesi wirid itu. Membuka panduan atau menukar langkah tidak menambah bacaan.
- **Utama** menunjukkan jumlah semua zikir pada tarikh pilihan. Rekod lama dan sasaran asal dikekalkan mengikut nama zikir yang tersimpan pada hari tersebut.

## Wirid & Doa Selepas Solat

Buka **Wirid & Doa Selepas Solat** dari Utama, Solat atau Zikir. Dalam **Kaifiat Solat**, tekan **Wirid & Doa**.

- **Wirid pendek** mengikut lima langkah dalam gambar rujukan. Mulakan dengan istighfar penuh tiga kali, kemudian doa kesejahteraan, Ayat Kursi, tasbih, tahmid dan takbir masing-masing 33 kali serta tahlil penutup.
- **Wirid panjang** mengikut 26 langkah [panduan AkuIslam](https://akuislam.com/blog/ibadah/wirid-doa-selepas-solat/). Pilih 3 atau 7 kali pada langkah ketiga.
- Tekan **Langkah** untuk terus ke bacaan tertentu dalam kedua-dua versi. Pada langkah keempat wirid pendek, pilih **Tasbih**, **Tahmid** atau **Takbir**. Setiap bacaan mempunyai kaunter sendiri.
- **Doa** memaparkan pilihan pertama daripada panduan yang sama bagi kedua-dua versi. Tekan **Baca doa** di akhir wirid atau terus ke tab **Doa**. Tatal untuk membaca kesemua sembilan bahagian atau tekan **Pilih bahagian** untuk melompat ke bahagian tertentu.
- Tekan **Aa** untuk memilih **Rumi**, **Maksud** atau **Arab A+**. Ejaan Rumi membantu bacaan. Rujuk teks Arab untuk sebutan dan semak pautan rujukan bagi setiap langkah.

Gunakan **+1** untuk mengira dan **−** untuk membetulkan kiraan. Menutup pembaca dengan **×** mengekalkan kedudukan dan kiraan setiap versi selagi aplikasi belum dimuat semula. **Mula semula** dan **Selesai** mengosongkan sesi versi aktif sahaja. Bacaan yang sudah dikira kekal dalam rekod Zikir. Rekod solat dan qada tidak berubah.

## Simpan ke Home Screen iPhone

Selepas aplikasi diterbitkan menggunakan URL HTTPS, ikuti langkah ini.

1. Buka URL aplikasi menggunakan Safari pada iPhone.
2. Tekan butang **Share**.
3. Pilih **Add to Home Screen**.
4. Tekan **Add**.

Aplikasi ini telah disediakan sebagai PWA dan akan dibuka dalam paparan seperti aplikasi telefon.

## Supabase

Fail `.env.example` disediakan sebagai contoh. Kemudian salin fail itu kepada `.env` dan masukkan URL serta anon key daripada projek Supabase. Database dan login akan disambungkan dalam langkah seterusnya.
