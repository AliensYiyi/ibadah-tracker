// Portal e-Solat JAKIM • Kod zon berkuat kuasa 1 Januari 2027
export const zoneDirectory = 'https://www.e-solat.gov.my/index.php?pageId=50&siteId=24';

export const states = {
  JHR: 'Johor', KDH: 'Kedah', KTN: 'Kelantan', MLK: 'Melaka',
  NGS: 'Negeri Sembilan', PHG: 'Pahang', PRK: 'Perak', PLS: 'Perlis',
  PNG: 'Pulau Pinang', SBH: 'Sabah', SWK: 'Sarawak', SGR: 'Selangor',
  TRG: 'Terengganu', WLY: 'Wilayah Persekutuan',
};

const coverage = {
  JHR01: "Pulau Aur dan Pulau Pemanggil",
  JHR02: "Johor Bahru, Kota Tinggi, Mersing, Kulai",
  JHR03: "Kluang, Pontian",
  JHR04: "Batu Pahat, Muar, Segamat, Gemas Johor, Tangkak",
  KDH01: "Kota Setar, Kubang Pasu, Pokok Sena (Daerah Kecil)",
  KDH02: "Kuala Muda, Yan, Pendang",
  KDH03: "Padang Terap, Sik",
  KDH04: "Baling",
  KDH05: "Bandar Baharu, Kulim",
  KDH06: "Langkawi",
  KDH07: "Puncak Gunung Jerai",
  KTN01: "Bachok, Kota Bharu, Machang, Pasir Mas, Pasir Puteh, Tanah Merah, Tumpat, Kuala Krai, Mukim Chiku",
  KTN02: "Gua Musang (Daerah Galas dan Bertam), Jeli, Jajahan Kecil Lojing",
  MLK01: "Seluruh negeri Melaka",
  NGS01: "Tampin, Jempol",
  NGS02: "Jelebu, Kuala Pilah, Rembau",
  NGS03: "Port Dickson, Seremban",
  PHG01: "Pulau Tioman",
  PHG02: "Kuantan, Pekan, Muadzam Shah",
  PHG03: "Jerantut, Temerloh, Maran, Bera, Chenor, Jengka",
  PHG04: "Bentong, Lipis, Raub",
  PHG05: "Genting Sempah, Janda Baik, Bukit Tinggi",
  PHG06: "Cameron Highlands, Genting Highlands, Bukit Fraser",
  PHG07: "Daerah Rompin (Mukim Rompin, Mukim Endau, Mukim Pontian)",
  PLS01: "Kangar, Padang Besar, Arau",
  PNG01: "Seluruh negeri Pulau Pinang",
  PRK01: "Tapah, Slim River, Tanjung Malim",
  PRK02: "Kuala Kangsar, Sungai Siput, Ipoh, Batu Gajah, Kampar",
  PRK03: "Lenggong, Pengkalan Hulu, Gerik",
  PRK04: "Temengor, Belum",
  PRK05: "Kg Gajah, Teluk Intan, Bagan Datuk, Seri Iskandar, Beruas, Parit, Lumut, Sitiawan, Pulau Pangkor",
  PRK06: "Selama, Taiping, Bagan Serai, Parit Buntar",
  PRK07: "Bukit Larut",
  SBH01: "Bahagian Sandakan (Timur), Tomanggong, Sukau, Bandar Sandakan, Samawang, Kota Kinabatangan, Bukit Garam",
  SBH02: "Bahagian Sandakan (Barat), Terusan, Beluran, Kuamut, Jambongan, Paitan, Telupid, Tongod, Pinangah",
  SBH03: "Bahagian Tawau (Timur), Tambisan, Sahabat, Tungku, Semporna, Silabukan, Kunak, Lahad Datu",
  SBH04: "Bahagian Tawau (Barat), Balung, Bandar Tawau, Pulau Sebatik, Merotai, Kalabakan",
  SBH05: "Bahagian Kudat, Pulau Banggi, Pitas, Kota Marudu, Matunggong, Kudat",
  SBH06: "Gunung Kinabalu Ketinggian 4,101 m",
  SBH07: "Bahagian Pantai Barat, Ranau, Kota Belud, Tuaran, Tamparuli, Kota Kinabalu, Putatan, Penampang, Papar",
  SBH08: "Bahagian Pendalaman (Atas), Pensiangan, Nabawan, Sook, Sepulut, Tambunan, Keningau",
  SBH09: "Bahagian Pendalaman (Bawah), Tenom, Long Pa Sia, Membakut, Beaufort, Kuala Penyu, Weston, Menumbok, Sipitang",
  SGR01: "Hulu Selangor",
  SGR02: "Gombak",
  SGR03: "Petaling",
  SGR04: "Hulu Langat",
  SGR05: "Sepang",
  SGR06: "Sabak Bernam",
  SGR07: "Kuala Selangor",
  SGR08: "Klang",
  SGR09: "Kuala Langat",
  SWK01: "Bario, Ba'kelalan",
  SWK02: "Merapok",
  SWK03: "Lawas, Sundar, Trusan, Limbang, Nanga Mendamit",
  SWK04: "Sungai Asap, Long Murum, Long Busang, Belaga",
  SWK05: "Miri, Bekenu, Sibuti, Marudi, Mulu, Subis, Beluru, Tinjar, Telang Usan, Long Lama, Long Bedian, Niah, Suai",
  SWK06: "Sebauh, Pandan, Bintulu, Tatau",
  SWK07: "Bukit Mabong, Nanga Merit, Kapit, Song",
  SWK08: "Balingian, Mukah, Oya, Dalat, Igan, Selangau, Kanowit, Sibu",
  SWK09: "Matu, Daro, Julau, Bintangor, Pakan, Meradong, Sarikei, Tanjung Manis, Belawai, Rajang",
  SWK10: "Kabong, Roban, Saratok, Nanga Budu, Pusa, Debak, Spaoh, Betong, Lubok Antu, Engkilili, Sri Aman, Lingga, Pantu",
  SWK11: "Maludam, Sebuyau, Simunjan, Gedong, Tebedu, Balai Ringin, Serian, Sadong Jaya, Asajaya, Samarahan",
  SWK12: "Siburan, Padawan, Bau, Kuching, Lundu, Sematan",
  TRG01: "Kuala Terengganu, Marang, Kuala Nerus",
  TRG02: "Besut, Setiu",
  TRG03: "Hulu Terengganu",
  TRG04: "Dungun, Kemaman",
  WLY01: "Kuala Lumpur, Putrajaya",
  WLY02: "Labuan",
};

const searchTerms = {
  JHR02: 'JB Iskandar Puteri Pasir Gudang Skudai',
  JHR04: 'Ledang', MLK01: 'Melaka Tengah Alor Gajah Jasin Melaka Raya',
  KDH01: 'Alor Setar', NGS03: 'Nilai', PNG01: 'Penang George Town Georgetown Seberang Perai Butterworth Bayan Lepas',
  PRK03: 'Grik', SGR03: 'Petaling Jaya Subang Jaya PJ Shah Alam',
  SGR04: 'Bangi Kajang Semenyih Ulu Langat', SGR05: 'Cyberjaya KLIA',
  SGR08: 'Pelabuhan Klang Shah Alam', SWK09: 'Maradong', WLY01: 'KL WP',
};

export const zones = Object.entries(coverage).map(([code, areas]) => {
  const state = code.slice(0, 3);
  return { code, state, areas, search: [code, states[state], areas, searchTerms[code]].join(' ').toLowerCase() };
});

export const byCode = new Map(zones.map((zone) => [zone.code, zone]));

export function findZones(query, state = '') {
  const terms = query.trim().toLowerCase().split(/\s+/);
  return zones.filter(zone => (!state || state === zone.state) &&
    terms.every((term) => zone.search.includes(term)));
}
