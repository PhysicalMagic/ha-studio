/**
 * Interactieve staat en render-hulpfuncties voor de Home Assistant Dashboard Simulator
 * Gebaseerd op het echte dashboard van de gebruiker (Achter, Midden, Uplight, Kerst,
 * Voorzolder, Maan, Klimaat, Ramen & Deuren, Airco & Ventilator).
 */

export function createInitialDashboardState() {
  return {
    activeView: 'Home',
    activeNav: 'Home',
    sidebarOpen: true,
    activeScene: 'dag',
    badges: [
      { id: 'person', icon: 'person', label: 'Florian', value: 'Home', hueRule: 'openingen' },
      { id: 'temp_in', icon: 'temp', label: 'Binnen', value: '22.2 °C', hueRule: 'klimaat' },
      { id: 'temp_out', icon: 'weather', label: 'Buiten', value: '8.6 °C', hueRule: 'klimaat' },
      { id: 'door', icon: 'door_open', label: 'Deur', value: 'Open', hueRule: 'openingen' },
      { id: 'sunset', icon: 'sunset', label: 'Sunset', value: 'Tomorrow', hueRule: 'maan' },
      { id: 'sunrise', icon: 'sunrise', label: 'Sunrise', value: 'In 15h', hueRule: 'maan' }
    ],
    lights: {
      achter_magic: { name: 'light.magicled_achter', state: 'error', level: 0, note: 'Entity not found', kind: 'led' },
      achter_bed: { name: 'Achter Bed', state: 'unavailable', level: 0, note: 'Unavailable', kind: 'strip' },
      achter_bol: { name: 'Achter Bol', state: 'on', level: 1, kind: 'globe' },
      jetstrom_achter: { name: 'Jetstrom Achter', state: 'on', level: 50, kind: 'ceiling' },
      nok_achter_z: { name: 'NokAchterZ Nok Achter', state: 'on', level: 40, kind: 'bulb' },
      nok_voor: { name: 'Nok Voor', state: 'on', level: 40, kind: 'bulb' },
      jetstrom_voor: { name: 'Jetstrom Voor', state: 'on', level: 50, kind: 'ceiling' },
      uplight_deur: { name: 'Uplight Deur', state: 'on', level: 70, kind: 'bulb' },
      uplight_raam: { name: 'Uplight Raam', state: 'on', level: 70, kind: 'bulb' },
      voor_bureau: { name: 'light.bureau_voor', state: 'error', level: 0, note: 'Entity not found', kind: 'bulb' },
      voor_bol: { name: 'Voor Bol', state: 'on', level: 1, kind: 'globe' },
      ikea_voorzolder: { name: 'IKEA Voorzolder', state: 'off', level: 0, kind: 'lamp' },
      voorzolder_lamp: { name: 'Voorzolder Lamp', state: 'unavailable', level: 0, note: 'Unavailable', kind: 'bulb' },
      nok_achter_zolder: { name: 'Nok Achter', state: 'unavailable', level: 0, note: 'Unavailable', kind: 'lamp' }
    },
    uplightPreset: 75,
    kerst: [
      { id: 'kerst1', name: 'Kerst', on: true },
      { id: 'kerst2', name: 'Kerst2', on: true },
      { id: 'kerstboom', name: 'Kerstboom', on: true }
    ],
    openings: [
      { id: 'raam_achter', name: 'Raam Achter', kind: 'window', open: false },
      { id: 'raam_voor', name: 'Raam Voor', kind: 'window', open: false },
      { id: 'deur_kamer', name: 'Deur Kamer', kind: 'door', open: true },
      { id: 'deur_overloop', name: 'Deur Overloop', kind: 'door', open: false }
    ],
    hvac: {
      aircoMode: 'auto',
      fanOn: true,
      fanSpeed: 2
    },
    climate: {
      temp: 22.17,
      humidity: 47.35,
      tempSeries: [15.3, 16.9, 17.6, 17.7, 17.8, 17.9, 18.2, 18.7, 19.3, 20.1, 21.0, 22.17],
      humSeries: [52.4, 51.8, 50.6, 50.1, 50.2, 50.4, 50.8, 50.3, 49.4, 48.2, 47.0, 47.35]
    }
  };
}

const ICONS = {
  overview: '<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="5"/><rect x="13" y="10" width="8" height="11"/><rect x="3" y="13" width="8" height="8"/>',
  familie: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.2"/><path d="M16 14.5c2.5.4 4.5 2 4.5 4.5"/>',
  home: '<path d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z"/>',
  map: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
  energy: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10"/>',
  activity: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><rect x="3" y="5" width="2" height="2"/><rect x="3" y="11" width="2" height="2"/><rect x="3" y="17" width="2" height="2"/>',
  history: '<polyline points="3 17 9 11 13 15 21 7"/><line x1="3" y1="20" x2="21" y2="20"/>',
  climate: '<path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0z"/>',
  media: '<rect x="3" y="4" width="18" height="16"/><polygon points="10 9 16 12 10 15"/>',
  security: '<path d="M12 2L4 6v6c0 5 3.4 9.4 8 10 4.6-.6 8-5 8-10V6z"/>',
  folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  notifications: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  tv: '<rect x="2" y="5" width="20" height="13"/><line x1="8" y1="21" x2="16" y2="21"/>',
  sens: '<circle cx="12" cy="5" r="2"/><path d="M9 21l2-7-3-3 4-3 4 3-3 3 2 7"/>',
  more: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  alarm: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M5 3L2 6M19 3l3 3"/>',
  lights: '<path d="M9 18h6M10 21h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
  tuin: '<path d="M12 22V10"/><path d="M12 14c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6"/>',
  temp: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a3.8 3.8 0 1 0 4 0z"/>',
  weather: '<path d="M6.5 18h11a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8.2 9.2 4 4 0 0 0 6.5 18z"/>',
  sunset: '<path d="M17 18a5 5 0 0 0-10 0"/><line x1="2" y1="18" x2="22" y2="18"/><polyline points="8 6 12 10 16 6"/><line x1="12" y1="2" x2="12" y2="10"/>',
  sunrise: '<path d="M17 18a5 5 0 0 0-10 0"/><line x1="2" y1="18" x2="22" y2="18"/><polyline points="8 8 12 4 16 8"/><line x1="12" y1="4" x2="12" y2="12"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z"/>',
  light_off: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z"/><line x1="3" y1="3" x2="21" y2="21"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z"/>',
  ceiling: '<path d="M12 3v4"/><path d="M5 13a7 7 0 0 1 14 0H5z"/><path d="M10 16h4"/>',
  globe: '<circle cx="12" cy="11" r="6"/><path d="M9 18h6M10 21h4"/>',
  strip: '<rect x="4" y="9" width="16" height="6"/><line x1="8" y1="9" x2="8" y2="15"/><line x1="12" y1="9" x2="12" y2="15"/><line x1="16" y1="9" x2="16" y2="15"/>',
  lamp: '<polygon points="7 5 17 5 19 13 5 13"/><line x1="12" y1="13" x2="12" y2="20"/><line x1="8" y1="20" x2="16" y2="20"/>',
  led: '<path d="M12 4v4M6 12h12M8 12v6M16 12v6M9 8h6l1 4H8z"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="14" cy="9" r="1"/><circle cx="15" cy="14" r="1"/>',
  humidity: '<path d="M12 2.7C8 7.6 6 10.8 6 14a6 6 0 0 0 12 0c0-3.2-2-6.4-6-11.3z"/>',
  window: '<rect x="4" y="4" width="16" height="16"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/>',
  door_closed: '<rect x="6" y="3" width="12" height="18"/><rect x="14" y="11" width="1.5" height="2"/>',
  door_open: '<path d="M5 21V3h9l4 2v14l-4 2H5z"/><line x1="14" y1="3" x2="14" y2="21"/><rect x="11" y="11" width="1.5" height="2"/>',
  airco: '<polyline points="7 14 12 9 17 14"/><polyline points="7 9 12 4 17 9"/><line x1="5" y1="19" x2="19" y2="19"/>',
  airco_cool: '<polyline points="7 10 12 15 17 10"/><polyline points="7 5 12 10 17 5"/><line x1="5" y1="19" x2="19" y2="19"/>',
  power: '<path d="M12 3v9"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/>',
  fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10C12 6 14.5 4 16 5.5S15 10 12 10z"/><path d="M14 12c4 0 6 2.5 4.5 4S14 15 14 12z"/><path d="M12 14c0 4-2.5 6-4 4.5S9 14 12 14z"/><path d="M10 12c-4 0-6-2.5-4.5-4S10 9 10 12z"/>',
  alert: '<path d="M12 4L3 20h18z"/><line x1="12" y1="10" x2="12" y2="14"/><rect x="11.3" y="16" width="1.4" height="1.5"/>',
  unknown: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.5-2.5 2-2.5 3.5"/><rect x="11.3" y="16" width="1.4" height="1.5"/>'
};

export function simIcon(name, size = 14) {
  const body = ICONS[name] || ICONS.more;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" style="flex-shrink:0;display:block;">${body}</svg>`;
}

export function buildSparklineSvg(values, minVal, maxVal, accentHex) {
  const w = 320;
  const h = 76;
  const padY = 8;
  const span = Math.max(0.01, maxVal - minVal);
  const points = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * w;
    const y = h - padY - ((v - minVal) / span) * (h - padY * 2);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const lineD = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`)
    .join(' ');
  const areaD = `${lineD} L ${w} ${h} L 0 ${h} Z`;
  const last = points[points.length - 1];

  return `
    <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="ha-spark-svg" aria-hidden="true">
      <line x1="0" y1="${h * 0.25}" x2="${w}" y2="${h * 0.25}" stroke="#353331" stroke-dasharray="2 3" stroke-width="1"/>
      <line x1="0" y1="${h * 0.55}" x2="${w}" y2="${h * 0.55}" stroke="#353331" stroke-dasharray="2 3" stroke-width="1"/>
      <line x1="0" y1="${h * 0.85}" x2="${w}" y2="${h * 0.85}" stroke="#353331" stroke-dasharray="2 3" stroke-width="1"/>
      <path d="${areaD}" fill="${accentHex}" fill-opacity="0.16"/>
      <path d="${lineD}" fill="none" stroke="${accentHex}" stroke-width="2"/>
      <rect x="${Math.max(0, last[0] - 3)}" y="${Math.max(0, last[1] - 3)}" width="6" height="6" fill="#ffffff"/>
    </svg>
  `;
}

export function buildMoonVisualSvg(accentHex) {
  return `
    <svg viewBox="0 0 88 88" class="moon-svg" aria-label="Waning Crescent">
      <rect width="88" height="88" fill="#151413"/>
      <circle cx="44" cy="44" r="30" fill="#262523"/>
      <path d="M 44 14 A 30 30 0 1 0 44 74 A 18 30 0 1 1 44 14 Z" fill="#eae7e3"/>
      <rect x="4" y="4" width="6" height="6" fill="${accentHex}"/>
      <rect x="78" y="78" width="6" height="6" fill="#494642"/>
    </svg>
  `;
}
