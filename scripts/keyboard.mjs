// Drawing style shared by the generated illustrations: keyboards and devices.

export const KEY = 17; // size of a regular key
export const MINI_KEY = 10.5; // size of a key that stands on its own

export const INK = '#201b15';
export const KEY_TOP = '#fff';
export const RED_TOP = '#e2342c';
export const RED_SIDE = '#9c130e';
export const METAL = '#d5dbe3';
const CASE = '#f4f7fc';
const KEY_SIDE = '#a9bddb';

const r1 = (value) => Math.round(value * 10) / 10;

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

// Draws keys, with a case around those that touch each other.
export function drawKeyboard(keys) {
  const outline = keys
    .map(({x, y, width, height}) => rectangle(x, y, width, height))
    .join('');
  const white = drawKeys(keys.filter((key) => !key.red));
  const red = drawKeys(keys.filter((key) => key.red));
  const path = (color, strokeWidth, d) =>
    `<path fill="${color}" stroke="${color}" stroke-width="${strokeWidth}" d="${d}"/>`;

  return `<g stroke-linejoin="round">
    ${path(INK, 8, outline)}
    ${path(CASE, 5, outline)}
    ${path(KEY_SIDE, 3, white.sides)}
    ${path(KEY_TOP, 2.2, white.tops)}
    ${path(RED_SIDE, 3, red.sides)}
    ${path(RED_TOP, 2.2, red.tops)}
  </g>`;
}

// Devices, centered at the origin.

export function drawMouse() {
  return `<g stroke="${INK}" stroke-width="1.8"><rect x="-15" y="-27" width="30" height="54" rx="15" fill="${KEY_TOP}"/><path fill="${RED_TOP}" d="M0 -27a15 15 0 0 0 -15 15v6h15z"/><path fill="none" d="M-15 -6h30M0 -27v21"/><rect x="-2.6" y="-20" width="5.2" height="10" rx="2.6" fill="${KEY_TOP}"/></g>`;
}

export function drawFlashDrive() {
  return `<g stroke="${INK}" stroke-width="1.8"><rect x="20" y="-6.5" width="15" height="13" fill="${METAL}"/><path fill="none" d="M26 -2.6h4M26 2.6h4"/><rect x="-35" y="-10" width="56" height="20" rx="5" fill="${KEY_TOP}"/><circle cx="-27" cy="0" r="2.4" fill="${INK}" stroke="none"/><path fill="none" d="M-17 0h27"/></g>`;
}
