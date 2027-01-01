import { byCode, zones } from './zones.js';
import { fetchJSON } from './service.js';

export const mapCredit = 'https://github.com/mptwaktusolat/jakim.geojson';
const maps = [
  'https://raw.githubusercontent.com/mptwaktusolat/jakim.geojson/master/malaysia.district-jakim.geojson',
  'https://cdn.jsdelivr.net/gh/mptwaktusolat/jakim.geojson@master/malaysia.district-jakim.geojson',
];

let mapRequest;
async function downloadMap() {
  for (const url of maps) {
    try {
      const data = await fetchJSON(url, 10000);
      if (data?.type === 'FeatureCollection' && data.features?.length) return data;
    } catch { /* Try the other host for the same open map. */ }
  }
  mapRequest = null;
  throw new Error('Peta zon tidak dapat dimuatkan. Semak internet atau pilih kawasan sendiri.');
}

// GeoJSON positions are [longitude, latitude]. Interior rings exclude holes.
function insideRing([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[i];
    const [bx, by] = ring[j];
    if ((ay > y) !== (by > y) && x < ax + ((y - ay) * (bx - ax)) / (by - ay)) {
      inside = !inside;
    }
  }
  return inside;
}

function contains(point, geometry) {
  if (!['Polygon', 'MultiPolygon'].includes(geometry?.type)) return false;
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  return polygons.some(([outer, ...holes]) =>
    insideRing(point, outer) && !holes.some(ring => insideRing(point, ring)));
}

function districtZone({ jakim_code: code, state, name }) {
  // Selangor and Sarawak were rezoned in 2027. Older maps may still give
  // a syntactically valid but different code for the same district.
  if (state === 'SGR' || state === 'SWK') {
    const district = name?.trim().toLowerCase().replace(/^ulu /, 'hulu ')
      .replace(/^maradong$/, 'meradong').replace(/^kota samarahan$/, 'samarahan');
    return zones.find(z => z.state === state &&
      z.areas.toLowerCase().split(', ').includes(district));
  }
  return byCode.get(code);
}

export function matchDistrict({ longitude, latitude }, map) {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  for (const { geometry, properties } of map.features) {
    if (!properties || !contains([longitude, latitude], geometry)) continue;
    const zone = districtZone(properties);
    if (zone) return { code: zone.code, district: properties.name };
  }
  return null;
}

export async function locateZone(geo = navigator.geolocation, secure = window.isSecureContext,
  getMap = () => (mapRequest ??= downloadMap())) {
  if (!secure) throw new Error('Lokasi memerlukan HTTPS atau localhost. Pilih kawasan secara manual.');
  if (!geo) throw new Error('Lokasi tidak tersedia pada peranti ini. Pilih kawasan secara manual.');
  const coords = await new Promise((resolve, reject) => {
    geo.getCurrentPosition(
      position => resolve(position.coords),
      error => reject(new Error(error.code === 1
        ? 'Akses lokasi tidak dibenarkan. Pilih kawasan di bawah atau benarkan lokasi dalam tetapan pelayar.'
        : 'Lokasi tidak dapat dikesan. Cuba lagi atau pilih kawasan di bawah.')),
      { timeout: 12000, maximumAge: 60000, enableHighAccuracy: true },
    );
  });
  const result = matchDistrict(coords, await getMap());
  if (!result) throw new Error('Zon Malaysia tidak dapat dikenal pasti di sini. Pilih kawasan secara manual.');
  return result;
}
