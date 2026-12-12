// Draws Indonesia as a set of keyboards and writes static/img/archipelago.svg.
//
//   npm run generate-archipelago
//
// The coastline is downloaded from Natural Earth (public domain). The output is
// deterministic: the same script always draws the same map.

import {writeFile} from 'node:fs/promises';

const COASTLINE_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson';
const OUTPUT = new URL('../static/img/archipelago.svg', import.meta.url);

// Map area, in degrees and in SVG units.
const WIDTH = 1200;
const HEIGHT = 462;
const WEST = 94.6;
const EAST = 141.4;
const NORTH = 6.6;
const SCALE = WIDTH / (EAST - WEST);

const KEY = 17; // size of a regular key
const MINI_KEY = 10.5; // size of the key that stands for a tiny island
const MIN_KEY_WIDTH = KEY * 0.72;
const STEP = 2; // horizontal resolution when tracing the coastline
const STRAIT = 14; // minimum gap between two neighbouring large islands
const SUNDA_STRAIT = 26;

const INK = '#201b15';
const CASE = '#f4f7fc';
const KEY_TOP = '#fff';
const KEY_SIDE = '#a9bddb';
const RED_TOP = '#e2342c';
const RED_SIDE = '#9c130e';
const METAL = '#d5dbe3';

// A longitude and latitude on each island that needs special treatment.
const ISLANDS = {
  sumatra: [102, -1],
  bangka: [106, -2.3],
  java: [110, -7.2],
  kalimantan: [114, -1],
  sulawesi: [120.2, -2.2],
  halmahera: [127.9, 1.2],
  seram: [129.4, -3.1],
  timor: [124.6, -9.4],
  papua: [138, -4],
};

// Islands that are drawn as a device instead of keys: center and the area that
// must stay free of keys.
const DEVICES = {
  halmahera: {center: [127.95, 0.75], clearance: [26, 38]}, // mouse
  seram: {center: [129.4, -3.2], clearance: [46, 20]}, // flash drive
  timor: {center: [125.2, -9.2], clearance: [48, 30]}, // USB plug
};

// Every provincial capital gets the closest red key on its island. Without an
// island, the closest one is used.
const CAPITALS = [
  ['Banda Aceh', 95.32, 5.55, 'sumatra'],
  ['Medan', 98.67, 3.59, 'sumatra'],
  ['Padang', 100.35, -0.95, 'sumatra'],
  ['Pekanbaru', 101.45, 0.51, 'sumatra'],
  ['Jambi', 103.61, -1.61, 'sumatra'],
  ['Bengkulu', 102.26, -3.8, 'sumatra'],
  ['Palembang', 104.75, -2.99, 'sumatra'],
  ['Bandar Lampung', 105.27, -5.43, 'sumatra'],
  ['Tanjungpinang', 104.45, 0.92],
  ['Pangkalpinang', 106.11, -2.13],
  ['Serang', 106.15, -6.12, 'java'],
  ['Jakarta', 106.85, -6.2, 'java'],
  ['Bandung', 107.61, -6.91, 'java'],
  ['Semarang', 110.42, -6.99, 'java'],
  ['Yogyakarta', 110.37, -7.8, 'java'],
  ['Surabaya', 112.75, -7.26, 'java'],
  ['Denpasar', 115.22, -8.65],
  ['Mataram', 116.12, -8.58],
  ['Kupang', 123.6, -10.17, 'timor'],
  ['Pontianak', 109.34, -0.03, 'kalimantan'],
  ['Palangka Raya', 113.92, -2.21, 'kalimantan'],
  ['Banjarbaru', 114.83, -3.44, 'kalimantan'],
  ['Samarinda', 117.15, -0.5, 'kalimantan'],
  ['Tanjung Selor', 117.37, 2.84, 'kalimantan'],
  ['Manado', 124.84, 1.49, 'sulawesi'],
  ['Gorontalo', 123.06, 0.54, 'sulawesi'],
  ['Palu', 119.87, -0.9, 'sulawesi'],
  ['Mamuju', 118.89, -2.68, 'sulawesi'],
  ['Makassar', 119.43, -5.14, 'sulawesi'],
  ['Kendari', 122.51, -3.99, 'sulawesi'],
  ['Ambon', 128.18, -3.69],
  ['Sofifi', 127.56, 0.73, 'halmahera'],
  ['Jayapura', 140.7, -2.53, 'papua'],
  ['Manokwari', 134.06, -0.86, 'papua'],
  ['Sorong', 131.25, -0.88, 'papua'],
  ['Nabire', 135.5, -3.36, 'papua'],
  ['Wamena', 138.95, -4.1, 'papua'],
  ['Merauke', 140.33, -8.5, 'papua'],
];

// Ambon is moved down a little, to stay clear of the flash drive.
const AMBON_KEY = [862, 277];

// Cables between the islands, as cubic Bézier curves.
const CABLES = [
  [[105.6, -4.6], [107.2, -3.6], [108.4, -4.8], [107.6, -6.8]], // Sumatra - Java
  [[105.4, -2.9], [107.4, -4.8], [108.6, -0.4], [110.8, -1.9]], // Sumatra - Kalimantan
  [[112.4, -7], [113.4, -5.6], [111.4, -4.6], [112.8, -2.8]], // Java - Kalimantan
  [[102.6, -0.4], [104.6, 3.4], [107, 3.4], [109.6, 0.9]], // Sumatra - Kalimantan
  [[115.6, -2.6], [117.2, -5], [117.2, -0.6], [119.8, -2.6]], // Kalimantan - Sulawesi
  [[124.4, 1], [125.2, 4.4], [127.9, 5.2], [127.95, 1.6]], // Sulawesi - mouse
  [[122.6, -4.2], [124.4, -6.4], [119.6, -6.4], [120.6, -8.6]], // Sulawesi - Flores
  [[123, -0.9], [125.4, -1.2], [125, -3.6], [128.1, -3.2]], // Sulawesi - flash drive
  [[130.7, -3.2], [132.4, -3.2], [131.8, -4.8], [134.6, -3.6]], // flash drive - Papua
  [[126.05, -8.82], [129.6, -7.2], [131.6, -10.6], [138.2, -8]], // USB plug - Papua
];

// Geometry

const project = ([lon, lat]) => [(lon - WEST) * SCALE, (NORTH - lat) * SCALE];
const distance = ([ax, ay], [bx, by]) => Math.hypot(ax - bx, ay - by);

function polygonArea(ring) {
  let sum = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    sum += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  }
  return Math.abs(sum / 2);
}

function isInside([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[i];
    const [bx, by] = ring[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) {
      inside = !inside;
    }
  }
  return inside;
}

// Mulberry32, a small seeded random number generator.
function createRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function loadIslands() {
  const response = await fetch(COASTLINE_URL);
  if (!response.ok) {
    throw new Error(`Cannot download the coastline: ${response.status}`);
  }
  const {features} = await response.json();
  const indonesia = features.find((f) => f.properties.ADM0_A3 === 'IDN');
  return indonesia.geometry.coordinates.map(([outline], id) => {
    const ring = outline.map(project);
    const xs = ring.map(([x]) => x);
    const ys = ring.map(([, y]) => y);
    return {
      id,
      ring,
      area: polygonArea(ring),
      left: Math.min(...xs),
      right: Math.max(...xs),
      top: Math.min(...ys),
      bottom: Math.max(...ys),
    };
  });
}

const contains = (island, [x, y]) =>
  x >= island.left &&
  x <= island.right &&
  y >= island.top &&
  y <= island.bottom &&
  isInside([x, y], island.ring);

// Keys

// Returns the island in each column of a row of keys, or null for the sea.
function traceRow(islands, top) {
  const columns = [];
  for (let x = 0; x < WIDTH; x += STEP) {
    const hits = new Map();
    for (let i = 0; i < 6; i++) {
      const point = [x + 1, top + ((i + 0.5) / 6) * KEY];
      const island = islands.find((candidate) => contains(candidate, point));
      if (island) {
        hits.set(island, (hits.get(island) ?? 0) + 1);
      }
    }
    const ranked = [...hits].sort((a, b) => b[1] - a[1] || a[0].id - b[0].id);
    const total = ranked.reduce((sum, [, count]) => sum + count, 0);
    columns.push(total >= 3 ? ranked[0][0] : null);
  }
  return columns;
}

// Closes narrow gaps within an island.
function closeBays(columns) {
  for (let i = 1; i < columns.length; i++) {
    if (columns[i] || !columns[i - 1]) {
      continue;
    }
    let end = i;
    while (end < columns.length && !columns[end]) {
      end++;
    }
    if ((end - i) * STEP <= 10 && columns[end] === columns[i - 1]) {
      columns.fill(columns[end], i, end);
    }
  }
}

// Keeps large islands apart that would otherwise touch in the same row.
function openStraits(columns) {
  const isLarge = (island) => island.area > 150;
  const gap = STRAIT / STEP;
  let last = -Infinity;
  let previous = null;
  for (let i = 0; i < columns.length; i++) {
    const island = columns[i];
    if (!island) {
      continue;
    }
    if (
      previous &&
      island !== previous &&
      i - last < gap &&
      isLarge(island) &&
      isLarge(previous)
    ) {
      for (let j = i; j < last + gap && columns[j] === island; j++) {
        columns[j] = null;
      }
      continue;
    }
    previous = island;
    last = i;
  }
}

// Splits a stretch of land into key widths that fill it exactly.
function splitIntoKeys(width, random, allowWideKeys) {
  const count = Math.max(1, Math.floor(width / KEY + 0.15));
  const rest = width - count * KEY;
  let widths = Array(count).fill(KEY);
  if (Math.abs(rest) < KEY * 0.25 || count === 1) {
    widths = widths.map((w) => w + rest / count);
  } else {
    const share = random() < 0.5 ? 1 : 0.5;
    widths[0] += rest * share;
    widths[count - 1] += rest * (1 - share);
  }
  if (count >= 6 && allowWideKeys && random() < 0.35) {
    const i = 2 + Math.floor(random() * (count - 5));
    widths.splice(i, 2, widths[i] + widths[i + 1]);
  }
  return widths;
}

function layOutKeys(islands, named) {
  const random = createRandom(5);
  const devices = Object.keys(DEVICES).map((name) => named[name]);
  const keyboards = islands.filter(
    (island) =>
      !devices.includes(island) && island !== named.bangka && island.area > 4,
  );
  const keys = [];
  const covered = new Set();

  for (let row = 0; row * KEY < HEIGHT; row++) {
    const top = row * KEY;
    const columns = traceRow(keyboards, top);
    closeBays(columns);
    openStraits(columns);

    const sumatraAbove = keys.filter(
      (key) => key.island === named.sumatra && key.row >= row - 1,
    );
    for (const key of sumatraAbove) {
      columns.forEach((island, i) => {
        if (
          island === named.java &&
          (i + 1) * STEP > key.x - SUNDA_STRAIT &&
          i * STEP < key.x + key.width + SUNDA_STRAIT
        ) {
          columns[i] = null;
        }
      });
    }

    let start = 0;
    while (start < columns.length) {
      if (!columns[start]) {
        start++;
        continue;
      }
      let end = start;
      while (columns[end]) {
        end++;
      }
      let x = start * STEP;
      let width = (end - start) * STEP;
      const island = columns[(start + end) >> 1];
      // The neck of Sulawesi is narrower than a key, but must not be lost.
      if (island === named.sulawesi && width >= 4 && width < KEY) {
        x -= (KEY - width) / 2;
        width = KEY;
      }
      if (width >= MIN_KEY_WIDTH) {
        columns.slice(start, end).forEach((c) => covered.add(c));
        const allowWideKeys = island !== named.kalimantan;
        for (const w of splitIntoKeys(width, random, allowWideKeys)) {
          keys.push({x, y: top, width: w, height: KEY, island, row});
          x += w;
        }
      }
      start = end;
    }
  }

  // Bangka is too close to Sumatra to be traced, so it gets one key next to it.
  const sumatraEdge = Math.max(
    ...keys
      .filter(
        ({island, y, height}) =>
          island === named.sumatra && y < 250 && y + height > 205,
      )
      .map((key) => key.x + key.width),
  );
  keys.push({
    x: Math.max(sumatraEdge + 14, 300),
    y: 217,
    width: KEY,
    height: KEY,
    island: named.bangka,
  });

  // Islands that are too small for a regular key get a mini key.
  for (const island of keyboards) {
    if (covered.has(island) || island.area < 13) {
      continue;
    }
    const center = [
      (island.left + island.right) / 2,
      (island.top + island.bottom) / 2,
    ];
    const nearDevice = Object.values(DEVICES).some((device) => {
      const [x, y] = project(device.center);
      const [w, h] = device.clearance;
      return Math.abs(center[0] - x) < w && Math.abs(center[1] - y) < h;
    });
    const key = createMiniKey(center, island);
    const nearKey = keys.some(
      (other) =>
        key.x < other.x + other.width + 7 &&
        key.x + key.width + 7 > other.x &&
        key.y < other.y + other.height + 7 &&
        key.y + key.height + 7 > other.y,
    );
    if (!nearDevice && !nearKey) {
      keys.push(key);
    }
  }

  // The first key, at the tip of Aceh, is as wide as an escape key.
  keys[0].width = Math.max(keys[0].width, KEY * 1.35);
  return keys;
}

function createMiniKey([x, y], island) {
  return {
    x: x - MINI_KEY / 2,
    y: y - MINI_KEY / 2,
    width: MINI_KEY,
    height: MINI_KEY,
    island,
    mini: true,
  };
}

// Capitals

function findClosestIsland(islands, point) {
  const distanceTo = ({ring}) =>
    isInside(point, ring)
      ? 0
      : Math.min(...ring.map((vertex) => distance(vertex, point)));
  return islands
    .map((island) => ({island, distance: distanceTo(island)}))
    .sort((a, b) => a.distance - b.distance)[0].island;
}

function markCapitals(keys, islands, named) {
  const candidates = [];
  let onDevices = 0;

  for (const [name, lon, lat, islandName] of CAPITALS) {
    if (islandName in DEVICES) {
      onDevices++; // drawn as a red button on the device
      continue;
    }
    const point = project([lon, lat]);
    const island = islandName
      ? named[islandName]
      : findClosestIsland(islands, point);

    if (!keys.some((key) => key.island === island)) {
      const key = createMiniKey(name === 'Ambon' ? AMBON_KEY : point, island);
      // Make room by removing the mini keys of neighbouring islands.
      for (let i = keys.length - 1; i >= 0; i--) {
        if (
          keys[i].mini &&
          Math.abs(keys[i].x - key.x) < MINI_KEY + 8 &&
          Math.abs(keys[i].y - key.y) < MINI_KEY + 8
        ) {
          keys.splice(i, 1);
        }
      }
      keys.push(key);
    }
    for (const key of keys.filter((k) => k.island === island)) {
      const center = [key.x + key.width / 2, key.y + key.height / 2];
      candidates.push({name, key, distance: distance(center, point)});
    }
  }

  const placed = new Set();
  candidates.sort((a, b) => a.distance - b.distance);
  for (const {name, key} of candidates) {
    if (!placed.has(name) && !key.red) {
      key.red = true;
      placed.add(name);
    }
  }
  if (placed.size + onDevices !== CAPITALS.length) {
    throw new Error('Some capitals have no key');
  }
}

// Drawing

const round = (value, digits) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};
const r1 = (value) => round(value, 1);
const toPoint = (coordinates) =>
  project(coordinates)
    .map((value) => round(value, 2))
    .join(' ');

// A rectangle, inset to leave room for a stroke with round joins.
function rectangle(x, y, width, height, inset = 0) {
  const w = width - 2 * inset;
  const h = height - 2 * inset;
  return `M${r1(x + inset)} ${r1(y + inset)}h${r1(w)}v${r1(h)}h${r1(-w)}z`;
}

function drawKeys(keys) {
  const sides = [];
  const tops = [];
  for (const key of keys) {
    const x = key.x + 0.7;
    const y = key.y + 0.7;
    const width = key.width - 1.4;
    const height = key.height - 1.4;
    sides.push(rectangle(x, y, width, height, 1.5));
    tops.push(rectangle(x + 1.6, y + 0.8, width - 3.2, height - 3.8, 1.1));
  }
  return {sides: sides.join(''), tops: tops.join('')};
}

function drawDevices() {
  const at = (name) => `translate(${toPoint(DEVICES[name].center)})`;
  const style = `stroke="${INK}" stroke-width="1.8"`;
  return `
  <g transform="${at('halmahera')}" ${style}><rect x="-15" y="-27" width="30" height="54" rx="15" fill="${KEY_TOP}"/><path fill="${RED_TOP}" d="M0 -27a15 15 0 0 0 -15 15v6h15z"/><path fill="none" d="M-15 -6h30M0 -27v21"/><rect x="-2.6" y="-20" width="5.2" height="10" rx="2.6" fill="${KEY_TOP}"/></g>
  <g transform="${at('seram')}" ${style}><rect x="20" y="-6.5" width="15" height="13" fill="${METAL}"/><path fill="none" d="M26 -2.6h4M26 2.6h4"/><rect x="-35" y="-10" width="56" height="20" rx="5" fill="${KEY_TOP}"/><circle cx="-27" cy="0" r="2.4" fill="${INK}" stroke="none"/><path fill="none" d="M-17 0h27"/></g>
  <g transform="${at('timor')} rotate(-24)" ${style}><rect x="-42" y="-7" width="18" height="14" fill="${METAL}"/><path fill="none" d="M-37 -2.6h4M-37 2.6h4"/><path fill="${KEY_TOP}" d="M-25 -10h34a5 5 0 0 1 5 5v10a5 5 0 0 1 -5 5h-34z"/><rect x="-20" y="-6" width="12" height="12" rx="2" fill="${RED_SIDE}" stroke="none"/><rect x="-19" y="-5.4" width="10" height="9" rx="1.4" fill="${RED_TOP}" stroke="none"/><rect x="14" y="-4.5" width="13" height="9" rx="2" fill="${INK}"/></g>`;
}

function draw(keys) {
  const cables = CABLES.map((points) => {
    const [start, ...curve] = points.map(toPoint);
    return `<path d="M${start}C${curve.join(' ')}"/>`;
  }).join('');
  const outline = keys
    .map(({x, y, width, height}) => rectangle(x, y, width, height))
    .join('');
  const white = drawKeys(keys.filter((key) => !key.red));
  const red = drawKeys(keys.filter((key) => key.red));
  const path = (color, strokeWidth, d) =>
    `<path fill="${color}" stroke="${color}" stroke-width="${strokeWidth}" d="${d}"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <!-- Generated by scripts/generate-archipelago.mjs. Do not edit.
       The ${CAPITALS.length} red buttons are the provincial capitals, including the left mouse
       button (Sofifi) and the button on the USB plug (Kupang). -->
  <g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${cables}</g>
  <g stroke-linejoin="round">
    ${path(INK, 8, outline)}
    ${path(CASE, 5, outline)}
    ${path(KEY_SIDE, 3, white.sides)}
    ${path(KEY_TOP, 2.2, white.tops)}
    ${path(RED_SIDE, 3, red.sides)}
    ${path(RED_TOP, 2.2, red.tops)}
  </g>${drawDevices()}
</svg>
`;
}

const islands = await loadIslands();
const named = Object.fromEntries(
  Object.entries(ISLANDS).map(([name, coordinates]) => {
    const island = islands.find((i) => contains(i, project(coordinates)));
    if (!island) {
      throw new Error(`Cannot find ${name}`);
    }
    return [name, island];
  }),
);
const keys = layOutKeys(islands, named);
markCapitals(keys, islands, named);
await writeFile(OUTPUT, draw(keys));
console.log(`Drew ${keys.length} keys and ${CAPITALS.length} capitals.`);
