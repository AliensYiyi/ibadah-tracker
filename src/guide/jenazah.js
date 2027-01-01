import { readings } from './recitations.js';

const forms = {
  Lelaki: {
    subject: 'هَذَا الْمَيِّتِ',
    third: 'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ',
    fourth: 'اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُ وَلَا تَفْتِنَّا بَعْدَهُ وَاغْفِرْ لَنَا وَلَهُ',
  },
  Perempuan: {
    subject: 'هَذِهِ الْمَيِّتَةِ',
    third: 'اللَّهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا وَعَافِهَا وَاعْفُ عَنْهَا',
    fourth: 'اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهَا وَلَا تَفْتِنَّا بَعْدَهَا وَاغْفِرْ لَنَا وَلَهَا',
  },
};

const roles = {
  Makmum: [' مَأْمُومًا', ' sebagai makmum'],
  Imam: [' إِمَامًا', ' sebagai imam'],
  Sendiri: ['', ''],
};

export const jenazahGenders = Object.keys(forms);
export const jenazahRoles = Object.keys(roles);

export function jenazahSteps(gender, role) {
  const { subject, third, fourth } = forms[gender];
  const [arabicRole, malayRole] = roles[role];
  const who = gender.toLowerCase();
  const intention = [
    `أُصَلِّي عَلَى ${subject} أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ${arabicRole} لِلَّهِ تَعَالَى`,
    `Sahaja aku menunaikan solat jenazah untuk jenazah ${who} ini dengan empat takbir, fardu kifayah${malayRole} kerana Allah Taala.`,
  ];
  const takbir = { id: 'takbir', label: 'Lafaz takbir', verses: [readings.takbir] };
  return [
    {
      id: 'jenazah1', title: 'Takbir pertama', type: 'Niat dan al-Fatihah',
      text: 'Berdiri menghadap kiblat jika mampu. Niat dalam hati semasa takbir pertama. Kemudian baca al-Fatihah.'
        + (role === 'Makmum' ? ' Sebagai makmum, niatkan mengikut imam dan ikuti setiap takbirnya.' : ''),
      sections: [
        { id: 'niatJenazah', label: 'Contoh lafaz niat · ' + role, verses: [intention] },
        takbir,
        { id: 'fatihah', label: 'Surah al-Fatihah', verses: readings.fatihah },
      ],
      refs: ['jenHTAR', 'jenYadim', 'jenMufti', 'fatihah', 'niat'],
    },
    {
      id: 'jenazah2', title: 'Takbir kedua', type: 'Selawat kepada Nabi',
      text: 'Bertakbir kali kedua sambil berdiri. Selepas itu berselawat kepada Nabi Muhammad SAW. Berikut contoh selawat Ibrahimiyyah.',
      sections: [takbir, { id: 'selawat', label: 'Selawat Ibrahimiyyah', verses: readings.selawat }],
      refs: ['jenHTAR', 'jenMufti', 'ibrahim'],
    },
    {
      id: 'jenazah3', title: 'Takbir ketiga', type: 'Doa untuk jenazah ' + who,
      text: 'Bertakbir kali ketiga dan doakan secara khusus jenazah yang disolatkan.',
      sections: [takbir, {
        id: 'doaJenazah', label: 'Doa untuk jenazah ' + who,
        verses: [[third, 'Ya Allah, ampunkanlah dia, rahmatilah dia, kurniakanlah kesejahteraan kepadanya dan maafkanlah dia.']],
      }],
      refs: ['jenHTAR', 'jenYadim', 'jenMufti'],
    },
    {
      id: 'jenazah4', title: 'Takbir keempat', type: 'Doa sunat untuk jenazah ' + who,
      text: 'Bertakbir kali keempat. Disunatkan berdoa sebelum memberi salam.',
      sections: [takbir, {
        id: 'doaKeempat', label: 'Contoh doa ringkas',
        verses: [[fourth, 'Ya Allah, janganlah Engkau halang kami daripada memperoleh pahala menguruskan jenazah ini. Peliharalah kami daripada ujian selepas pemergiannya dan ampunkanlah kami serta dia.']],
      }],
      refs: ['jenHTAR', 'jenYadim', 'jenMufti'],
    },
    {
      id: 'jenazahSalam', title: 'Salam', type: 'Akhir solat jenazah',
      text: 'Beri salam sambil berdiri. Salam pertama ialah rukun. Sunat memberi salam kedua.',
      verses: [readings.salam],
      refs: ['jenMufti', 'jenHTAR', 'salam'],
    },
  ];
}
