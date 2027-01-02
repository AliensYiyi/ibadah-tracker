import { readings } from './readings.js';

export const groups = ['Semua', 'Rutin', 'Perjalanan', 'Ilmu', 'Makan', 'Masjid', 'Umum'];
export const favoritesKey = 'ibadah-tracker-doa-saved-v1';

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\p{M}‘’'\u0640]/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const searchable = readings.map(item => {
  const { title, group, keywords, ar, rumi, ms, source } = item;
  return { item, text: normalize([title, group, keywords, ar, rumi, ms, source.label].join(' ')) };
});

export function findReadings(query, group, saved = null) {
  const terms = normalize(query).split(' ').filter(term => term && term !== 'doa');
  return searchable.filter(({ item, text }) =>
    (group === 'Semua' || item.group === group) &&
    (!saved || saved.includes(item.id)) &&
    terms.every(term => text.includes(term))
  ).map(({ item }) => item);
}

export function readFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem(favoritesKey));
    return Array.isArray(ids) ? readings.map(item => item.id).filter(id => ids.includes(id)) : [];
  } catch {
    return [];
  }
}
