import { BookIcon, DuaIcon, HomeIcon, MoonIcon, MosqueIcon } from '../AppIcons.jsx';

const icons = { book: BookIcon, home: HomeIcon, moon: MoonIcon, mosque: MosqueIcon, dua: DuaIcon };
const paths = {
  car: 'M4 10l2-5h12l2 5m-16 0h16l1 2v5H3v-5l1-2ZM5 17v2m14-2v2M6 14h2m8 0h2',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  enter: 'M10 7V3h10v18H10v-4M3 12h12m-4-4 4 4-4 4',
  exit: 'M14 7V3H4v18h10v-4m-5-5h12m-4-4 4 4-4 4',
  meal: 'M3 12h18a9 9 0 0 1-18 0ZM8 21h8M8 9c-2-2 2-3 0-5m5 5c-2-2 2-4 0-7m5 7c-2-2 2-3 0-5',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  speech: 'M7 4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H9l-5 3v-5a4 4 0 0 1-1-3V8a4 4 0 0 1 4-4ZM8 9h8m-8 4h5',
  heart: 'M12 21 3.8 12.5C-1 6.7 6.5.4 12 6.3 17.5.4 25 6.7 20.2 12.5Z',
  rain: 'M5 15a4 4 0 0 1 0-8 6.5 6.5 0 0 1 12.5 1A4 4 0 0 1 19 16M9 14l-2 5m7-5-3 8m6-5-1 3',
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v17l-7-4.4L5 21V4a1 1 0 0 1 1-1Z',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  close: 'M6 6l12 12M6 18 18 6',
  link: 'M6 18 18 6M7 6h11v11',
};

export function Icon({ name, filled = false }) {
  const Existing = icons[name];
  return Existing ? <Existing /> : (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

// A small arched window for the featured ayah, independent of the prayer timetable.
export function Arch() {
  return (
    <svg className="doa-arch" viewBox="0 0 156 122" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="doa-sky" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#052f3c" /><stop offset="1" stopColor="#4caa90" />
        </linearGradient>
        <path id="doa-frame" d="M41 122V66Q41 40 89 12Q137 40 137 66V122Z" />
        <clipPath id="doa-window"><use href="#doa-frame" /></clipPath>
        <path id="doa-star" d="M0-4Q0 0 3 0Q0 0 0 4Q0 0-3 0Q0 0 0-4" fill="#ffe4a5" />
      </defs>
      <path d="M34 122V66Q34 35 89 4Q144 35 144 66V122" stroke="#ffe5a4" opacity=".5" />
      <use href="#doa-frame" fill="url(#doa-sky)" />
      <g clipPath="url(#doa-window)">
        <path d="M93 34a15 15 0 1 0 10 24A16 16 0 0 1 93 34" fill="#ffe7ac" />
        <path d="M30 81Q56 72 93 91T148 70V123H30Z" fill="#88c8ae" />
        <path d="M36 112Q53 85 93 84T146 65V124H36Z" fill="#338e7c" />
        <path d="M34 84Q72 84 98 104T150 97V124H34Z" fill="#0d605d" />
        <path d="M28 123Q78 101 100 108T155 85V127H28Z" fill="#0b4145" />
      </g>
      <use href="#doa-frame" stroke="#f2daa5" strokeWidth="1.6" />
      <use href="#doa-star" x="65" y="60" /><use href="#doa-star" x="106" y="44" />
      <use href="#doa-star" x="117" y="63" /><use href="#doa-star" x="85" y="76" />
      <use href="#doa-star" x="23" y="26" /><use href="#doa-star" x="13" y="79" />
      <use href="#doa-star" x="146" y="20" />
    </svg>
  );
}
