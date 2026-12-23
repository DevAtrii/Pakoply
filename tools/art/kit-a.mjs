// Drawing helpers for the Lahore, Karachi and first Faisalabad paintings.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const INK = '#1a1310';
export const C = {
  ver: '#e4382b', verD: '#a81f1c', mar: '#f7a81b', marD: '#c8730f', par: '#1fa35a', parD: '#11693c',
  cob: '#2a5bd7', cobD: '#1a3690', rani: '#e5408b', raniD: '#a3205d', cream: '#fff3da', creamD: '#e2c79a',
  gold: '#ffd34d', teal: '#17a3b8', tealD: '#0c6473', wood: '#8a4a22', woodD: '#5b2c14', woodL: '#b9692f',
};
/** Skin tones as [base, shadow, light]. */
export const SKIN = {
  wheat: ['#dd9b66', '#b06a3f', '#f3bd8a'],
  tan: ['#c67f4b', '#94532c', '#e2a06b'],
  brown: ['#a5633a', '#74401f', '#c88754'],
  fair: ['#efb88a', '#c6805a', '#ffd8b2'],
};

// ---------- small pieces ----------
const trim = (t) => t.replace(/^(-?)0\./, '$1.');
export const f1 = (n) => trim(String(Math.round(n * 10) / 10));
const f2 = (n) => trim(String(Math.round(n * 100) / 100));
const SIZE = { m: 2, l: 2, h: 1, v: 1, q: 4, t: 2, c: 6, s: 4, a: 7, z: 0 };
const join = (list) => list.reduce((out, n) => { const t = f1(n); return out + (out && !t.startsWith('-') && !(t.startsWith('.') && /\.\d*$/.test(out)) ? ' ' : '') + t; }, '');
/** Writes a path as short as it can: one decimal, and whichever of absolute or relative is shorter. */
export function nums(d) {
  const parts = d.match(/[a-z]|-?(?:\d*\.\d+|\d+)/gi) ?? [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, out = '', last = '';
  const rd = (n) => Math.round(n * 10) / 10;
  while (i < parts.length) {
    if (/[a-z]/i.test(parts[i])) cmd = parts[i++];
    else if (cmd === 'M') cmd = 'L';
    else if (cmd === 'm') cmd = 'l';
    const k = cmd.toLowerCase(), rel = cmd === k;
    if (k === 'z') { out += 'z'; last = 'z'; [x, y] = [sx, sy]; continue; }
    const v = parts.slice(i, i + SIZE[k]).map(Number);
    i += SIZE[k];
    const isX = (j) => (k === 'h' ? true : k === 'v' ? false : k === 'a' ? j === 5 : j % 2 === 0);
    const isPos = (j) => k !== 'a' || j > 4;
    const abs = v.map((n, j) => rd(isPos(j) && rel ? n + (isX(j) ? x : y) : n));
    const dif = abs.map((n, j) => rd(isPos(j) ? n - (isX(j) ? x : y) : n));
    const write = (letter, list) => { const t = join(list); return letter === last && k !== 'm' ? (t.startsWith('-') ? t : ' ' + t) : letter + t; };
    const A = write(k.toUpperCase(), abs), R = write(k, dif);
    const small = R.length < A.length;
    out += small ? R : A;
    last = small ? k : k.toUpperCase();
    if (k === 'h') x = abs[0]; else if (k === 'v') y = abs[0]; else [x, y] = abs.slice(-2);
    if (k === 'm') [sx, sy] = [x, y];
  }
  return out;
}
export const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const stroke = (w, s) => (w ? ` stroke-width="${f1(w)}"${s && s !== INK ? ` stroke="${s}"` : ''}` : '');
/** Path: shape text, fill, ink width, ink colour, extra attributes. */
export const p = (d, fill = 'none', w = 0, s = INK, x = '') => `<path d="${nums(d)}" fill="${fill}"${stroke(w, s)}${x && ' ' + x}/>`;
export const l = (d, s = INK, w = 0.8, x = '') => p(d, 'none', w, s, x);
export const c = (x, y, r, fill = 'none', w = 0, s = INK, a = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}"${stroke(w, s)}${a && ' ' + a}/>`;
export const e = (x, y, rx, ry, fill = 'none', w = 0, s = INK, rot = 0, a = '') =>
  `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${fill}"${stroke(w, s)}${rot ? ` transform="rotate(${f1(rot)} ${f1(x)} ${f1(y)})"` : ''}${a && ' ' + a}/>`;
export const r = (x, y, w, h, fill = 'none', sw = 0, rx = 0, s = INK, a = '') =>
  `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rx ? ` rx="${f1(rx)}"` : ''} fill="${fill}"${stroke(sw, s)}${a && ' ' + a}/>`;
export const g = (attrs, ...kids) => `<g${attrs ? ' ' + attrs : ''}>${kids.flat(9).join('')}</g>`;
/** Place children at x, y, scaled and turned. Negative sx mirrors them. */
export const at = (x, y, s, rot, ...kids) => {
  const [sx, sy] = Array.isArray(s) ? s : [s, s];
  const scale = sx === 1 && sy === 1 ? '' : ` scale(${f2(sx)}${sx === sy ? '' : ' ' + f2(sy)})`;
  return `<g transform="translate(${f1(x)} ${f1(y)})${rot ? ` rotate(${f1(rot)})` : ''}${scale}">${kids.flat(9).join('')}</g>`;
};
export const fade = (o, ...kids) => `<g opacity="${o}">${kids.flat(9).join('')}</g>`;
export const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const mix = (a, b, t) => {
  const full = (s) => (s.length === 4 ? s.replace(/[^#]/g, '$&$&') : s);
  [a, b] = [full(a), full(b)];
  // A gradient has no single colour, so its shine or shade is the plain light or dark one.
  if (a.startsWith('url')) return b;
  const h = (s, i) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * t).toString(16).padStart(2, '0')).join('');
};
export const dark = (a, t = 0.35) => mix(a, '#1c0f24', t);
export const lite = (a, t = 0.35) => mix(a, '#fff2cc', t);

// ---------- one picture ----------
export class Sheet {
  constructor(id) { this.id = id; this.n = 0; this.defs = []; this.named = new Map(); this.solid = new Map(); }
  key() { return `${this.id}-${(this.n++).toString(36)}`; }
  /** Draw something once in <defs>; later calls reuse it. */
  sym(name, make) {
    if (!this.named.has(name)) {
      const k = this.key();
      this.named.set(name, k);
      this.defs.push(`<g id="${k}">${make()}</g>`);
    }
    return this.named.get(name);
  }
  use(k, x = 0, y = 0, a = '') { return `<use href="#${k}"${x ? ` x="${f1(x)}"` : ''}${y ? ` y="${f1(y)}"` : ''}${a && ' ' + a}/>`; }
  put(k, x, y, s = 1, rot = 0, a = '') {
    const [sx, sy] = Array.isArray(s) ? s : [s, s];
    return `<use href="#${k}" transform="translate(${f1(x)} ${f1(y)})${rot ? ` rotate(${f1(rot)})` : ''}${sx === 1 && sy === 1 ? '' : ` scale(${f2(sx)}${sx === sy ? '' : ' ' + f2(sy)})`}"${a && ' ' + a}/>`;
  }
  /** A main shape: flat colour, then details cut to its edge, then the ink outline on top. */
  form(d, fill, inner = '', w = 2, s = INK) {
    const k = this.key();
    this.defs.push(`<path id="${k}" d="${nums(d)}"/><clipPath id="${k}c"><use href="#${k}"/></clipPath>`);
    const solid = this.solid.get(fill); // plain colour under a pattern, or hairlines show between its tiles
    return (solid ? `<use href="#${k}" fill="${solid}"/>` : '') + `<use href="#${k}" fill="${fill}"/><g clip-path="url(#${k}c)">${[inner].flat(9).join('')}</g>` + (w ? `<use href="#${k}" fill="none"${stroke(w, s)}/>` : '');
  }
  lin(stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1, a = '') {
    const k = this.key();
    this.defs.push(`<linearGradient id="${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${a && ' ' + a}>${stops.map(([o, col, op]) => `<stop offset="${o}" stop-color="${col}"${op === undefined ? '' : ` stop-opacity="${op}"`}/>`).join('')}</linearGradient>`);
    return `url(#${k})`;
  }
  rad(stops) {
    const k = this.key();
    this.defs.push(`<radialGradient id="${k}">${stops.map(([o, col, op]) => `<stop offset="${o}" stop-color="${col}"${op === undefined ? '' : ` stop-opacity="${op}"`}/>`).join('')}</radialGradient>`);
    return `url(#${k})`;
  }
  pat(w, h, body, a = '') {
    const k = this.key();
    this.defs.push(`<pattern id="${k}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${a && ' ' + a}>${body}</pattern>`);
    this.solid.set(`url(#${k})`, body.match(/^<rect[^>]*fill="(#\w+)"/)?.[1]);
    return `url(#${k})`;
  }
  glow(col = '#ffcf5a') { return (this.glows ??= {})[col] ??= this.rad([[0, '#fff6c8', 0.95], [0.25, col, 0.6], [1, col, 0]]); }
  /**
   * `style` makes it a joke. Two ways to see only its last frame: the reduced-motion setting, and `#<place id>-still` after the
   * file name, because browsers do not pass that setting on to a picture shown with <img>.
   */
  out(body, style = '') {
    if (style) {
      const end = 'animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important';
      style += `:target~g *{${end}}@media (prefers-reduced-motion:reduce){*{${end}}}`;
    }
    const text = [body].flat(9).join('').replaceAll(' fill="none"', ''); // the root group already says none
    const [inside, looks] = shareLooks(`<g fill="none" stroke="${INK}" stroke-width="0" stroke-linecap="round" stroke-linejoin="round"><defs>${this.defs.join('')}</defs>${text}</g>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180"><style>${looks}${style.replace(/\s+/g, ' ').replace(/ ?([{};:,]) ?/g, '$1')}</style>${style && `<g id="${this.id.replace(/-egg$/, '')}-still"/>`}${inside}</svg>`;
  }
}
/** Fill, ink and opacity that many shapes share become one short class. Saves about a quarter of the file. */
function shareLooks(text) {
  const tag = /<(path|circle|ellipse|rect|use)\b[^>]*?\/>/g, look = / (fill|stroke|stroke-width|opacity)="([^"]*)"/g;
  const keyOf = (t) => [...t.matchAll(look)].map((m) => `${m[1]}:${m[2]}`).sort().join(';');
  const count = new Map();
  for (const [t] of text.matchAll(tag)) { const k = keyOf(t); if (k) count.set(k, (count.get(k) ?? 0) + 1); }
  const names = new Map();
  let rules = '';
  for (const [k, n] of [...count].sort((x, y) => y[1] - x[1])) {
    if ((k.length + 6) * n < k.length + 12 + n * 11) continue;
    const i = names.size, name = i < 26 ? String.fromCharCode(65 + i) : String.fromCharCode(65 + (i % 26)) + Math.floor(i / 26);
    names.set(k, name);
    rules += `.${name}{${k}}`;
  }
  return [text.replace(tag, (t) => { const name = names.get(keyOf(t)); return name ? t.replace(look, '').replace(/^<\w+/, (m) => `${m} class="${name}"`) : t; }), rules];
}
const folder = fileURLToPath(new URL('../../public/art/', import.meta.url));
export function save(name, svg) {
  mkdirSync(folder, { recursive: true });
  writeFileSync(`${folder}${name}.svg`, svg);
  const shapes = (svg.match(/<(path|circle|ellipse|rect|use)\b/g) ?? []).length;
  const size = (svg.length / 1024).toFixed(1);
  console.log(name, `${size} kB`, `${shapes} shapes`, svg.length > (name.endsWith('-egg') ? 90000 : 60000) ? 'TOO BIG' : '');
}

// ---------- limbs and hands ----------
const smooth = (pts) => {
  if (pts.length === 2) return `M${pts[0]}L${pts[1]}`;
  let d = `M${pts[0]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const end = i === pts.length - 2 ? b : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    d += `Q${a} ${end}`;
  }
  return d;
};
/** A sleeve or leg through some points, with ink around it, a shadow and a light stripe. */
export function limb(pts, w, col, { ink = 1.6, cap = 'round', shade = dark(col, 0.3), hi = lite(col, 0.3), side = 1 } = {}) {
  const d = smooth(pts);
  const cut = cap === 'round' ? '' : `stroke-linecap="${cap}"`;
  const move = (k) => `transform="translate(${f1(-w * k * side)} ${f1(-w * k * 0.7)})" ${cut}`;
  return l(d, INK, w + ink * 2, cut) + l(d, shade, w, cut) + l(d, col, w * 0.7, move(0.13)) + l(d, hi, w * 0.14, move(0.27));
}
/** Hands: the wrist is at 0, 0 and the fingers go right. About 11 long at size 1. */
export function hand(kind, skin = SKIN.tan, w = 1.1) {
  const [b, d, h] = skin;
  if (kind === 'point')
    return p('M-1,-2.6 L2,-3 Q3.6,-5.4 5.6,-5.2 Q6.4,-4.2 5.2,-3.1 L11.4,-3 Q12.8,-2.1 11.4,-1.1 L6.8,-.7 Q8,.3 6.6,1.1 Q7.2,2.3 5.6,2.7 Q5.4,4 3.6,3.8 L-1,2.9 Z', b, w) +
      l('M6.8,-.7 L4.4,-.6 M6.6,1.1 L4.2,1.1 M5.6,2.7 L3.8,2.6', d, 0.7) + l('M6,-2.3 L10.6,-2.2', h, 0.6) + p('M10.6,-2.8 L11.6,-2.6 Q12,-2.1 11.4,-1.7 L10.4,-1.8Z', '#f6c9b8');
  if (kind === 'open')
    return p('M-1,-2.8 L2.4,-3.2 Q3.2,-6 5.2,-6.4 Q6.4,-5.6 5.4,-3.4 L10,-4.2 Q11.4,-3.6 10.2,-2.6 L7,-1.7 L11.6,-1.4 Q12.6,-.5 11.4,.2 L7,.3 L10.8,1.4 Q11.4,2.5 10.2,2.8 L6.4,2 L8.6,3.6 Q8.6,4.8 7.4,4.6 L3.4,3.4 L-1,2.8Z', b, w) +
      l('M1.6,2 Q3.4,.4 3,-2 M3.6,1.4 Q4.8,.2 4.6,-1.4', d, 0.7) + l('M7,-2.7 L9.6,-3.4 M7.6,-.7 L11,-.7', h, 0.6);
  if (kind === 'pinch')
    return p('M-1,-2.8 L3,-3.4 Q6.4,-4.4 8.4,-2.2 Q8.8,-1 7.4,-.9 L5.8,-1.6 Q7.6,.2 6.6,1.4 Q6.8,3 5,3 Q4,4.2 2.4,3.4 L-1,2.8Z', b, w) + l('M6.6,1.4 L4.2,.6 M5,3 L3.4,2', d, 0.7) + l('M3,-2.6 Q5.6,-3.2 7.2,-2', h, 0.6);
  return p('M-1,-2.9 L2.4,-3.5 Q5,-4.6 6.6,-3 Q8,-2.6 7.6,-1.2 Q8.4,-.2 7.5,.8 Q8,2 6.8,2.5 Q6.4,4 4.4,3.7 L-1,2.9Z', b, w) +
    l('M7.6,-1.2 L4.8,-1 M7.5,.8 L4.6,.7 M6.8,2.5 L4.6,2.2', d, 0.7) + l('M2.2,-3 Q1.8,-.6 4.6,-1', d, 0.7) + l('M3,-2.8 Q5,-3.4 6.2,-2.4', h, 0.6);
}

// ---------- faces ----------
export const EYE = { open: 1, wide: 1.75, half: 0.62 };
function eye(x, y, w, kind, gaze, fem, dir) {
  if (kind === 'happy') return l(`M${x - w},${y + 0.8} Q${x},${y - 2.6} ${x + w},${y + 0.6}`, INK, 1.2) + (fem ? l(`M${x + w * dir},${y + 0.4} l${1.2 * dir},-1`, INK, 0.8) : '');
  if (kind === 'shut') return l(`M${x - w},${y - 0.2} Q${x},${y + 1.8} ${x + w},${y - 0.2}`, INK, 1.1);
  const k = EYE[kind] ?? 1;
  const top = 3.1 * k;
  return p(`M${x - w},${y + 0.4} Q${x - 0.2},${y - top} ${x + w},${y} Q${x},${y + 2.2 * Math.max(k, 0.8)} ${x - w},${y + 0.4}Z`, '#fffaf0') +
    c(x + gaze[0], y + gaze[1] - 0.2, k > 1 ? 1.05 : 1.35, '#3a1d10') + c(x + gaze[0] + 0.4, y + gaze[1] - 0.7, 0.45, '#fff') +
    l(`M${x - w - 0.2},${y + 0.6} Q${x - 0.2},${y - top - 0.2} ${x + w + 0.2},${y}`, INK, fem ? 1.4 : 1.1) +
    (fem ? l(`M${x + w * dir},${y} l${1.4 * dir},-1.2`, INK, 0.9) + l(`M${x - w},${y + 0.7} Q${x},${y + 2.6} ${x + w},${y + 0.2}`, INK, 0.5) : l(`M${x - w * 0.6},${y + 2} Q${x},${y + 2.7} ${x + w * 0.7},${y + 1.7}`, '#5d2c18', 0.4));
}
export const MOUTH = {
  smile: () => l('M-.6,7.6 Q3.6,11.6 7.4,7.2', '#5d1a14', 1.1) + l('M-1.2,7 L-.2,8.2', '#5d1a14', 0.7),
  grin: () => p('M-.8,7.2 Q3.6,8.4 7.4,6.8 Q6.8,11.8 3.2,11.8 Q0,11.6 -.8,7.2Z', '#7a1720', 0.8) + p('M-.4,7.6 Q3.6,8.7 7.1,7.1 L6.7,8.9 Q3.4,10 .2,9.2Z', '#fffaf0') + e(3.4, 11, 1.8, 0.7, '#e5596a'),
  o: () => e(3.6, 9.2, 1.9, 2.4, '#5d1018', 0.9) + e(3.6, 10.4, 1.1, 0.8, '#e5596a'),
  shout: () => p('M-.6,6.8 Q3.6,5.6 7.2,6.6 Q8,13 3.4,13.2 Q-1,13 -.6,6.8Z', '#5d1018', 0.9) + p('M0,7 Q3.6,6.2 6.8,6.9 L6.6,8.2 Q3.4,7.6 .2,8.4Z', '#fffaf0') + e(3.4, 11.8, 2.2, 1, '#e5596a'),
  flat: () => l('M0,8.8 Q3.6,8.2 6.6,8.8', '#5d1a14', 1.1),
  wry: () => l('M0,9.4 Q4,9.4 7,7.2', '#5d1a14', 1.1),
  grit: () => p('M-.4,7.6 Q3.4,6.8 7,7.6 L6.8,10.6 Q3.4,11.4 -.2,10.6Z', '#fffaf0', 0.8) + l('M-.2,9.1 L6.8,9.1 M1.4,7.3 V10.9 M3.4,7.2 V11 M5.4,7.3 V10.9', INK, 0.5),
  lips: () => p('M.2,8.4 Q2.2,6.8 3.6,7.7 Q5,6.8 6.8,8 Q5.6,10.8 3.6,10.8 Q1.6,10.8 .2,8.4Z', '#c3203a', 0.6) + l('M.4,8.5 Q3.6,9.4 6.6,8.1', '#5d1018', 0.7) + l('M2.8,9.9 L4.4,9.9', '#ff8a94', 0.6),
  lipgrin: () => p('M-.6,7.2 Q3.6,7.4 7.4,6.7 Q6.8,12 3.4,12 Q.2,12 -.6,7.2Z', '#c3203a', 0.7) + p('M.4,8.1 Q3.6,8.5 6.6,7.7 Q6,10.4 3.4,10.5 Q1,10.4 .4,8.1Z', '#fffaf0'),
};
export const MOUSTACHE = {
  curl: (h) => p('M3.6,5.6 Q6,4.8 8,6.6 Q10,8.2 12,6.6 Q12.8,5.2 11.6,4.4 Q14.4,4.6 13.6,7.4 Q12,10.2 8.4,9.2 Q5.6,8.4 3.8,7.6 Q1.6,8.8 -1.6,9.4 Q-5.6,9.8 -6.4,6.6 Q-6.4,4.4 -4.6,4.8 Q-5.4,6.4 -3.6,7.2 Q-1.4,7.6 .2,6.2 Q1.8,5 3.6,5.6Z', h, 0.6) + l('M4.8,6.4 Q7,6.4 8.6,8 M2.4,6.6 Q.4,8.2 -2,8.4', lite(h, 0.35), 0.5),
  thick: (h) => p('M3.6,5.4 Q7,4.8 8.8,8.4 Q9,10.4 7.4,9.6 Q5.4,8 3.8,8 Q1.6,8.2 -.4,10 Q-2,10.6 -1.6,8.4 Q0,5 3.6,5.4Z', h, 0.6) + l('M5,6.4 L7,8 M3.6,6.2 V7.4 M2,6.4 L.2,8.2', lite(h, 0.35), 0.5),
  thin: (h) => p('M3.6,6 Q6.4,5.8 8,7.6 Q5.8,7.2 3.7,7 Q1.6,7.4 -.4,8 Q1,6 3.6,6Z', h, 0.3),
};
/** What sits on top of the head. Each gets the colours it needs. */
export const HAIR = {
  // Sindhi cap: the front edge is cut in an arch, and little mirrors are sewn on
  topi: (h, a = C.ver, b = C.gold) => p('M-9.4,3 C-11,-1 -10.6,-5 -9,-7 L-6.4,-8 C-7.2,-4 -7,-1 -7,1 C-7.4,2.4 -8.4,3 -9.4,3Z M10.4,-3.6 L8.6,-8 L6,-10 L10.6,-9Z', h, 0.8) + p('M-10.4,-5.4 C-11,-14 -9,-20.4 .6,-20.8 C9.6,-21 12.4,-15 11.2,-6.4 C8.6,-7.4 7,-9.6 5.8,-11.6 Q4.2,-14 2.4,-11.8 C0,-8.4 -5,-6.6 -10.4,-5.4Z', a, 1.5) + p('M5,-20.4 C10,-19.6 12.2,-15 11.2,-6.4 L8,-8.4 C9.4,-13 8.4,-17.6 5,-20.4Z', dark(a, 0.4), 0, INK, 'opacity=".6"') + l('M-10.2,-7.4 C-5,-8.4 -1,-10.4 1.4,-13.4 Q4.2,-16.4 6.8,-13 C8,-11 9.4,-9.4 11.2,-8.6', b, 1.5) + l('M-10.4,-13 Q0,-20 11.4,-13.4', b, 0.9, 'stroke-dasharray="1.4 1.2"') + dots([[-7.6, -10.6], [-3.6, -12.4], [-6, -16], [0, -17.4], [6, -17], [9.4, -12.6]], 1.7, '#e8fbff', 0.5),
  short: (h) => p('M-9.6,2 C-12.4,-8 -8.4,-17 1,-17 C8.4,-17.2 11.8,-12 10.4,-4.6 C9.8,-7.6 8.6,-9 7,-10 C3,-8.6 -2,-8.6 -5,-10.4 C-6.4,-8 -7,-4.4 -7,-.8 C-7.4,.8 -8.6,1.6 -9.6,2Z', h, 1.2) + l('M-6,-12.4 Q-1,-16 5,-14.6 M-8.6,-7 Q-8,-11 -5.4,-13.4 M1,-10.4 Q4,-11.4 6.4,-13', lite(h, 0.35), 0.7),
  fringe: (h) => p('M-9.6,3 C-13,-8 -8.4,-17.4 1,-17.4 C9,-17.6 12.4,-11.6 10.4,-3.6 L8.8,-6.6 L7.4,-4.8 L5.4,-7.6 L3.4,-5 L1.2,-7.8 L-1.4,-5.2 L-3.6,-8 C-6,-6 -6.8,-3 -7,-.4 C-7.4,1.4 -8.6,2.4 -9.6,3Z', h, 1.2) + l('M-6,-12 Q0,-16 5.6,-14 M-1,-9 L.6,-12.4 M4.6,-8.6 L5.4,-11.6', lite(h, 0.35), 0.7),
  side: (h) => p('M-9.6,3 C-11,-1 -10.6,-5 -8.8,-7 L-6.6,-7 C-7.4,-4 -7,-1 -7,1 C-7.4,2.4 -8.6,3 -9.6,3Z', h, 1),
};
/**
 * One head, about 27 tall at size 1, turned three quarters to the right (dir -1 turns it left).
 * `light` is the side the light comes from on the page: -1 left, 1 right.
 */
export function head(sheet, o) {
  const { x, y, s = 1, dir = 1, light = -1, skin = SKIN.tan, eyes = 'open', gaze = [0.5, 0], brow = 0, mouth = 'smile', mo, hair = 'short', hairC = '#241512', fem = false, blush = fem ? 0.45 : 0.3, over = '', under = '', planes = '', tilt = 0, w = 1.6, stubble = false, extra = '', face = '' } = o;
  const [b, d, h] = skin;
  const side = light * dir; // -1: light falls on the back of the head
  const F = 'M-8.6,-3 C-9.2,-12.4 -3,-14.4 1,-14.4 C7.2,-14.4 10.2,-10 9.7,-4.4 C9.4,-2.4 10.4,-.8 10.2,1.4 C10,3 9.8,4 9.4,5.4 C8.6,9.6 6.2,13.4 2.2,13.4 C-3,13.4 -8.2,9.4 -8.6,3 Z';
  const shade = side < 0 ? 'M5.6,-15 C9,-6 9.4,5 2,14.4 L14,14 L14,-15Z' : 'M-3.4,-15 C-7,-6 -6.4,7 1.6,14.6 L-14,14 L-14,-15Z';
  const inner = p(shade, d, 0, INK, 'opacity=".75"') + p('M-9,9 Q0,15.6 9,7 L9,16 L-9,16Z', d, 0, INK, 'opacity=".5"') +
    e(side < 0 ? -3.6 : 5.6, -9.4, 3, 2, h, 0, INK, 0, 'opacity=".7"') + e(6.8, 5.2, 2.6, 1.9, '#e4563f', 0, INK, 0, `opacity="${blush}"`) + e(-2.4, 5.6, 3, 2, '#e4563f', 0, INK, 0, `opacity="${blush}"`) +
    (stubble ? p('M-8.6,3 Q-6,8 -1,7.4 Q3.6,5 8,7 L10,3 L9,16 L-9,16Z', '#3a2a30', 0, INK, 'opacity=".28"') : '');
  const bl = brow; // positive lifts the inner ends (worried), negative drops them (cross)
  const browC = hairC;
  const brows = fem
    ? l(`M-3.6,${-3.9 + bl * 0.3} Q-1,${-6.2 - bl * 0.4} 2.2,${-4.4 - bl}`, browC, 1.1) + l(`M4.6,${-4.4 - bl} Q7,${-6 - bl * 0.3} 9,${-4 + bl * 0.4}`, browC, 1.1)
    : p(`M-4,${-3.6 + bl * 0.4} Q-1.4,${-7 - bl * 0.3} 2.4,${-4.8 - bl} L2.2,${-3.4 - bl} Q-1,${-5 - bl * 0.3} -4,${-3.6 + bl * 0.4}Z`, browC, 0.5) + p(`M4.6,${-4.8 - bl} Q7.4,${-6.8 - bl * 0.3} 9.6,${-3.8 + bl * 0.4} Q7.2,${-4.8 - bl * 0.3} 4.7,${-3.5 - bl}Z`, browC, 0.5);
  const nose = p('M3.6,-1.4 C4.4,1 7.4,2.8 6.8,4.6 C6,6 3.4,5.8 2.6,5 C3.4,3.4 3.6,1 3.6,-1.4Z', side < 0 ? d : h, 0, INK, 'opacity=".55"') + l('M4,-2 C4.4,.8 7.4,2.8 6.8,4.6 C6.2,5.8 3.8,5.8 2.6,4.9', INK, 0.9);
  const ear = p('M-7.6,-2 C-10.6,-4 -12,-.6 -11,2 C-10.4,4.4 -8.6,5.4 -7.4,4Z', side < 0 ? b : d, 1.2) + l('M-8.4,-.4 Q-10.2,-.6 -9.6,2', d, 0.7);
  const hairF = typeof hair === 'function' ? hair : HAIR[hair];
  const body = under + (fem ? '' : ear) + sheet.form(F, b, inner + planes, w) +
    eye(-0.9, -0.4, 2.7, eyes, gaze, fem, -1) + eye(6.6, -0.6, 2.2, eyes, gaze, fem, 1) + brows + nose +
    (mo && mouth !== 'shout' ? '' : '') + (MOUTH[mouth] ?? (() => mouth))() + (mo ? MOUSTACHE[mo](hairC) : '') + face + (hairF ? hairF(hairC) : '') + over;
  return at(x, y, [s * dir, s], tilt * dir, body) + extra;
}

// ---------- town ----------
/** A brick pattern whose bricks all differ a little. */
export function bricks(sheet, base = '#c25a36', { w = 7, h = 3.2, seed = 3, mortar = dark(base, 0.45) } = {}) {
  const rand = rng(seed);
  const tones = [base, dark(base, 0.16), lite(base, 0.16), mix(base, '#7a2f3c', 0.4)], sets = ['', '', '', ''];
  for (let row = 0; row < 4; row++) for (let i = row % 2 ? -1 : 0; i < 3; i++) {
    const t = rand();
    sets[t < 0.45 ? 0 : t < 0.65 ? 1 : t < 0.85 ? 2 : 3] += `M${i * w + (row % 2 ? w / 2 : 0) + 0.3},${row * h + 0.3} h${w - 0.6} v${h - 0.6} h${0.6 - w}Z`;
  }
  return sheet.pat(w * 3, h * 4, r(0, 0, w * 3, h * 4, mortar) + sets.map((d, i) => (d ? p(d, tones[i]) : '')).join(''));
}
/** Star lattice for carved screens. */
export const jaali = (sheet, line = '#5b2c14', back = '#ffcf5a', size = 4) =>
  sheet.pat(size, size, r(0, 0, size, size, back) + l(`M0,0 L${size},${size} M${size},0 L0,${size}`, line, 0.7) + c(size / 2, size / 2, size * 0.18, line) + c(0, 0, size * 0.18, line) + c(size, 0, size * 0.18, line) + c(0, size, size * 0.18, line) + c(size, size, size * 0.18, line));
/** Pointed arch as a path. */
export const arch = (x, y, w, h) => `M${x},${y + h} V${y + h * 0.42} Q${x + w * 0.06},${y + h * 0.16} ${x + w / 2},${y} Q${x + w * 0.94},${y + h * 0.16} ${x + w},${y + h * 0.42} V${y + h}Z`;
/** Many small dots as one path. */
export const dots = (pts, w, col, ink = 0) => { const d = pts.map(([x, y]) => `M${x},${y}h.1`).join(''); return (ink ? l(d, INK, w + ink * 2) : '') + l(d, col, w); };
/** Carved wooden balcony window of the old city, seen from the front. Alike pieces share one path. */
export function jharoka(sheet, x, y, w, h, { wood = C.wood, glow = '#ffcf5a', curtain = C.par, bays = 3, ink = 1 } = {}) {
  const D = dark(wood, 0.45), L = lite(wood, 0.3);
  const lattice = jaali(sheet, D, glow, 3);
  const bw = (w - 3) / bays, by = y + h * 0.65;
  const bx = (i) => x + 1.5 + i * bw;
  const each = (n, fn) => range(n, (i) => fn(bx(i), i));
  const n = Math.round((w + 6) / 2.4), slats = Math.round(w / 3);
  return p(each(bays + 1, (q) => `M${q - 1.4},${y + h} h2.8 q-.2,5 -1.4,7.6 q-1.2,-2.6 -1.4,-7.6Z`), D, ink * 0.6) + l(each(bays + 1, (q) => `M${q},${y + h + 1} v4`), L, 0.4) +
    r(x, y + h * 0.18, w, h * 0.82, wood, ink) +
    p(each(bays, (q, i) => (i % 2 ? '' : arch(q + 0.8, y + h * 0.24, bw - 1.6, h * 0.42))), dark(glow, 0.55), ink * 0.7) + p(each(bays, (q, i) => (i % 2 ? arch(q + 0.8, y + h * 0.24, bw - 1.6, h * 0.42) : '')), glow, ink * 0.7) +
    l(each(bays, (q, i) => (i % 2 ? `M${q + bw / 2},${y + h * 0.26} V${y + h * 0.66} M${q + 1},${y + h * 0.46} h${bw - 2}` : '')), D, 0.5) +
    p(each(bays, (q) => `M${q + 1.2},${by} V${y + h * 0.42} q${bw * 0.5},${h * 0.04} ${bw * 0.34},${h * 0.23}Z`), curtain, 0.4) + p(each(bays, (q) => `M${q + bw - 1.2},${by} V${y + h * 0.42} q${-bw * 0.4},${h * 0.04} ${-bw * 0.26},${h * 0.23}Z`), dark(curtain, 0.3), 0.4) +
    p(each(bays, (q) => `M${q + 0.8},${y + h * 0.7} h${bw - 1.6} v${h * 0.22} h${1.6 - bw}Z`), lattice, ink * 0.6) +
    p(each(bays + 1, (q) => `M${q - 0.6},${y + h * 0.2} h1.2 v${h * 0.78} h-1.2Z`), L, 0.4) + r(x - 1, y + h * 0.95, w + 2, 2, L, ink * 0.8) +
    // sloping roof with a cut fringe
    p(`M${x - 3},${y + h * 0.18} L${x + 2},${y} H${x + w - 2} L${x + w + 3},${y + h * 0.18}Z`, dark(wood, 0.2), ink) + l(range(slats, (i) => `M${x + 3 + i * 3},${y + 0.6} l${(i / slats - 0.5) * 4},${h * 0.16}`), L, 0.4) +
    p(`M${x - 3},${y + h * 0.18} ` + range(n, () => `q${(w + 6) / n / 2},2.8 ${(w + 6) / n},0 `) + 'Z', L, ink * 0.5);
}
/** A hanging wire with bulbs. Returns wire, glow and glass. */
export function bulbs(sheet, x1, y1, x2, y2, sag, n, { cols = ['#ffe27a'], s = 1, wire = 0.7, glow = 7 } = {}) {
  const k = sheet.sym('bulb', () => r(-0.9, -0.4, 1.8, 1.8, '#3b2a22') + p('M-.8,1.2 C-3,3 -2,6 0,6 C2,6 3,3 .8,1.2Z', 'inherit', 0.5) + e(-0.7, 3.2, 0.5, 1, '#fff'));
  const q = (t) => [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * ((x1 + x2) / 2) + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + sag * 2) + t * t * y2];
  let halo = '', glass = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = q((i + 0.5) / n);
    const col = cols[i % cols.length];
    if (glow) halo += c(x, y + 3.6 * s, glow * s, sheet.glow(col));
    glass += sheet.put(k, x, y, s, 0, `fill="${col}"`);
  }
  return l(`M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag * 2} ${x2},${y2}`, INK, wire) + halo + glass;
}
/** Cloth shade with stripes, folds, scallops and a stitched edge. */
export function awning(sheet, x, y, w, h, a, b, { n = 10, slant = 6, drop = 6, w: ink = 2.4, trim = C.gold } = {}) {
  const sw = w / n;
  const top = (k) => x + slant + (k * (w - slant * 2)) / n, bot = (k) => x + k * sw;
  const stripe = (i, from, to) => `M${top(i + from)},${y} H${top(i + to)} L${bot(i + to)},${y + h} H${bot(i + from)}Z`;
  const scallop = (i) => `M${bot(i)},${y + h} h${sw} v${drop * 0.4} q${-sw / 2},${drop} ${-sw},0Z`;
  const odd = (fn, k) => range(n, (i) => (i % 2 === k ? fn(i) : ''));
  return p(odd((i) => stripe(i, 0, 1), 0), a) + p(odd((i) => stripe(i, 0, 1), 1), b) + p(range(n, (i) => stripe(i, 0.66, 1)), dark(a, 0.6), 0, INK, 'opacity=".22"') + p(range(n, (i) => stripe(i, 0.12, 0.24)), '#fff', 0, INK, 'opacity=".3"') +
    p(`M${x},${y + h} h${w} v2 h${-w}Z`, '#3a1020', 0, INK, 'opacity=".3"') + p(odd(scallop, 0), dark(a, 0.08), ink * 0.5) + p(odd(scallop, 1), dark(b, 0.06), ink * 0.5) +
    dots(Array.from({ length: n }, (_, i) => [bot(i + 0.5), y + h + drop * 0.42]), 2, trim, 0.5) + l(range(n, (i) => `M${bot(i) + 0.6},${y + h + drop * 0.36} q${sw / 2 - 0.6},${drop * 0.72} ${sw - 1.2},0 `), trim, 0.5, 'stroke-dasharray="1 1.2"') +
    l(`M${x + slant},${y} L${x},${y + h} H${x + w} L${x + w - slant},${y}`, INK, ink);
}
/** Paper kite with a cross stick and a tail. */
export const kite = (x, y, s, a, b, rot = 0, tail = 1) => at(x, y, s, rot, l(`M0,8 q3,4 0,8 q-3,4 1,${8 * tail}`, INK, 0.5), p('M0,-8 L6.6,0 L0,8 L-6.6,0Z', a, 1), p('M0,-8 L6.6,0 L0,0Z M0,8 L-6.6,0 L0,0Z', b), c(0, 0, 1.7, C.cream, 0.4), l('M0,-8 V8 M-6.6,0 Q0,-5 6.6,0', INK, 0.5), p('M-2,8 h4 l-2,3.6Z', a, 0.6));
export const bird = (x, y, s, col = INK) => l(`M${x - 4 * s},${y - 1.6 * s} Q${x - 2 * s},${y - 3 * s} ${x},${y} Q${x + 2 * s},${y - 3.4 * s} ${x + 4.4 * s},${y - 1.4 * s}`, col, Math.max(0.6, 1.1 * s));

// ---------- painted ornament ----------
/** Truck-art flower with two rings of petals and leaves. */
export function flower(sheet, a = C.rani, b = C.cream, mid = C.gold) {
  return sheet.sym(`fl${a}${b}${mid}`, () =>
    range(4, (i) => `<path transform="rotate(${i * 90 + 45})" d="M0,-5 Q4,-9 1.6,-13 Q0,-11 -1.6,-13 Q-4,-9 0,-5Z" fill="${C.par}" stroke-width=".6"/>`) +
    range(8, (i) => `<path transform="rotate(${i * 45})" d="M0,-2 C-4,-5 -3,-9 0,-9.6 C3,-9 4,-5 0,-2Z" fill="${a}" stroke-width=".7"/>`) +
    range(8, (i) => `<path transform="rotate(${i * 45 + 22.5})" d="M0,-1 C-2.2,-3 -1.8,-5.4 0,-6 C1.8,-5.4 2.2,-3 0,-1Z" fill="${b}"/>`) + c(0, 0, 2.3, mid, 0.7) + c(-0.6, -0.6, 0.7, '#fff'));
}
/** Border strip of diamonds and dots, w long and 6 high. */
export const strip = (sheet, x, y, w, a = C.ver, b = C.gold, d = C.cob, h = 6) =>
  r(x, y, w, h, a) + r(x, y, w, h, sheet.pat(h * 1.4, h, r(0, 0, h * 1.4, h, a) + p(`M0,${h / 2} L${h * 0.35},${h * 0.12} L${h * 0.7},${h / 2} L${h * 0.35},${h * 0.88}Z`, b, 0.4) + c(h * 0.35, h / 2, h * 0.14, d) + c(h * 1.05, h * 0.5, h * 0.16, C.cream) + c(h * 1.05, h * 0.16, h * 0.08, b) + c(h * 1.05, h * 0.84, h * 0.08, b), `x="${x}" y="${y}"`), 0.8);

// ---------- creatures ----------
/** A curled sleeping cat, about 24 wide, its belly on y = 0. */
export const catAsleep = (sheet, col = '#ee9440', stripe = '#b45a1c') =>
  sheet.form('M-12,0 C-15,-7 -9,-13.4 0,-13 C9,-13.4 14,-7 12.6,0Z', col, p('M4,-14 q-3,5 0,9 M-1,-14 q-3,4 -.6,8 M8.6,-12 q-2,4 0,8', 'none', 1.6, stripe) + p('M-12,1 Q0,-5 13,1Z', dark(col, 0.3)) + e(-4, -11, 5, 1.6, lite(col, 0.5)), 1.6) +
  p('M12,-1.6 C6,1.6 -4,1.4 -9,-.6 C-11,-2 -9.6,-4 -7.6,-3 C-3,-1.4 5,-1.4 10,-4Z', col, 1.2) + l('M-3,-1.6 l.4,2 M2,-1.8 l.2,2 M6.4,-2.6 l.8,2', stripe, 1.1) +
  p('M-14.6,-4.6 C-15.8,-9 -14.6,-11.4 -14.2,-13 L-11,-10.8 Q-9.4,-11.2 -7.6,-10.8 L-4.6,-13 C-4,-10 -3.4,-8 -4.2,-4.8 C-5.4,-1.8 -13,-1.6 -14.6,-4.6Z', col, 1.4) + p('M-13.6,-11 L-12,-10.2 L-13.4,-8.8Z M-5.2,-11 L-6.8,-10.2 L-5.2,-8.8Z', '#f7b7a6') + l('M-12.6,-6.6 q1.2,1.2 2.4,0 M-8.2,-6.6 q1.2,1.2 2.4,0', INK, 0.8) + p('M-9.9,-5.2 h1.4 l-.7,.9Z', '#d8505a') + l('M-9.2,-4.3 q-.8,1 -1.6,.4 M-9.2,-4.3 q.8,1 1.6,.4 M-14.4,-5 l-3,-.4 M-14.2,-4.2 l-2.8,.8', INK, 0.4);
/** A small owl, 9 tall, sitting at 0, 0. */
export const owl = (col = '#b98a5a') => p('M-4,0 C-5.4,-4 -4.6,-7 -4,-9.4 L-2,-8.2 H2 L4,-9.4 C4.6,-7 5.4,-4 4,0Z', col, 1) + p('M-2.6,-.6 C-3,-3 -1.4,-4.2 0,-4.2 C1.4,-4.2 3,-3 2.6,-.6Z', lite(col, 0.5)) + l('M-1.4,-2.8 l.6,.6 l.6,-.6 M.4,-2.8 l.6,.6 l.6,-.6 M-.6,-1.4 l.6,.6 l.6,-.6', dark(col, 0.4), 0.4) + dots([[-1.9, -6.2], [1.9, -6.2]], 3, '#ffe27a', 0.5) + dots([[-1.7, -6.2], [2.1, -6.2]], 1.3, INK) + p('M-.7,-5.4 h1.4 l-.7,1.5Z', C.mar, 0.4);
/** Crow looking right, feet at 0, 0. */
export const crow = (s = 1) => at(0, 0, s, 0, l('M-1,-3 V0 M1,-3 V0', '#4a3a34', 0.7), p('M-9,-3 L-3,-6 C-2,-10 1,-11.4 3.4,-11 C6,-11 6.4,-9.4 6.2,-8.6 L10,-7.6 L6,-6.8 C5.6,-3.4 2,-2.2 -1.6,-2.8 L-8,-1.4Z', '#3a3a4c', 0.9), p('M-3,-6 C0,-8 3,-6 2,-3.6 Q-1,-2.6 -5,-2.8Z', '#20202e'), c(4, -9.2, 0.7, '#fff'), c(4.2, -9.2, 0.35, INK));

// ---------- small people ----------
/** A light head for people in the distance, 10 tall, looking right. */
export function face({ skin = SKIN.tan, hair = 'short', hairC = '#241512', mo, mood = 'smile', hat = C.cream, fem = false } = {}) {
  const [b, d, h] = skin;
  const M = { smile: l('M.2,2.6 Q1.8,4 3.4,2.4', '#5d1a14', 0.6), open: p('M.2,2.2 Q1.8,1.8 3.5,2.1 Q3.4,4.6 1.8,4.5 Q.2,4.4 .2,2.2Z', '#6b1620', 0.4) + l('M.7,2.5 h2.3', '#fff', 0.6), flat: l('M.4,3.1 h2.6', '#5d1a14', 0.6), o: e(1.9, 3.3, 0.8, 1.1, '#6b1620', 0.4) }[mood];
  const under = hair === 'dupatta' ? p('M3.6,-4.6 C2,-7.6 -3,-7.8 -5,-4.6 C-7,-1 -5.6,4 -8,8.6 L2.6,8 L2.4,4Z', hat, 0.9) : hair === 'braid' ? p('M-3.4,0 q-3,4 -2.4,11 l1.8,1 q1,-6 2,-10Z', hairC, 0.7) + l('M-5,9 h2', C.ver, 1.2) : '';
  const top = {
    short: p('M-4.2,.6 C-5.2,-4 -3,-6.4 .4,-6.4 C3.8,-6.4 4.8,-4 4.2,-1.6 C3,-3.6 -1,-3 -2.4,-3.6 C-3,-2 -3,0 -4.2,.6Z', hairC, 0.6),
    dupatta: p('M4,-2.4 C3.6,-6 1,-7.2 -1.4,-6.8 C-5,-6.4 -5.6,-2 -5,2.6 L-3,3.6 C-3.4,-1 -2.6,-4.4 1,-4.6 C2.6,-4.6 3.4,-3.6 4,-2.4Z', hat, 0.8) + l('M3.6,-2.8 C2.8,-4.4 1.6,-4.6 1,-4.6 C-2.6,-4.4 -3.4,-1 -3,3.4', C.gold, 0.6),
    braid: p('M-4.2,1 C-5.2,-4 -3,-6.4 .4,-6.4 C3.8,-6.4 4.8,-4 4.2,-1.4 C2.6,-4 1,-4.4 .4,-4.6 C-2,-3.6 -3,-1 -4.2,1Z', hairC, 0.6),
    topi: p('M-4.4,-2 C-4.6,-6 -3,-7.6 .2,-7.6 C3.6,-7.6 4.8,-5.6 4.4,-2.4 Q0,-4.4 -4.4,-2Z', hat, 0.8) + l('M-3.8,-3.6 Q0,-5.6 4,-3.8', C.ver, 0.7, 'stroke-dasharray=".8 .9"') + l('M-4.2,-1.6 q-.2,1.6 .2,2.6', hairC, 1),
    cap: p('M-4.4,-2 C-4.6,-6 -3,-7 .2,-7 C3.6,-7 4.8,-5.4 4.4,-2.8 L8,-2 Q8,-1 6,-1.2 Q0,-3.4 -4.4,-2Z', hat, 0.8) + l('M-4.2,-1.6 q-.2,1.6 .2,2.6', hairC, 1),
    pagri: p('M-5.4,-1.4 C-7,-6 -3.6,-8.6 .4,-8.4 C5,-8.4 6.6,-5 5,-2 Q0,-4.6 -5.4,-1.4Z', hat, 0.8) + l('M-5,-3.4 Q0,-7 5.2,-3.6 M-3.6,-6 Q1,-8.4 4.8,-5.4', dark(hat, 0.35), 0.6) + p('M-5,-3 q-3,3 -2.4,8 l2,-.6 q-.4,-4 1.6,-6Z', hat, 0.6),
  }[hair] ?? '';
  return under + p('M-4,-1 C-4.2,-4.6 -1.6,-5.6 .4,-5.6 C3.4,-5.6 4.6,-3.6 4.2,-.8 C4.6,.6 4.2,1.4 4,2.4 C3.4,4.6 2.2,5.6 .6,5.6 C-2,5.6 -3.8,3.4 -4,1Z', b, 0.9) + p('M2.4,-5 C3.6,-2 3.4,3 .8,5.4 C2.6,5.4 3.6,4 4,2.4 C4.4,1 4.4,-.4 4.2,-2 C4.2,-3.6 3.4,-4.6 2.4,-5Z', d, 0, INK, 'opacity=".55"') +
    dots([[0.2, -0.3], [2.9, -0.4]], 1.7, '#fffaf0') + dots([[0.5, -0.3], [3.1, -0.4]], 1, INK) + l('M-1.2,-1.9 q1.2,-.9 2.4,-.2 M2.2,-2 q1,-.8 1.9,-.1', hairC, fem ? 0.4 : 0.7) + l('M1.8,.2 q1.2,1 .2,1.5', d, 0.6) + (fem ? c(0, 1.8, 0.7, '#e4563f', 0, INK, 'opacity=".4"') : '') + M + (mo ? p('M1.9,1.6 Q3.6,1.4 4.4,2.8 Q3,2.8 1.9,2.4 Q.8,3 -.8,3 Q.2,1.4 1.9,1.6Z', hairC) : '') + top;
}
/**
 * A person about 42 tall with the feet at x, y. Arms are [elbow x, elbow y, hand x, hand y] with the feet at 0 and up negative.
 * `hold` is drawn at the front hand; `vest`, `shawl` and `print` dress them.
 */
export function person(o) {
  const { x = 0, y = 0, s = 1, dir = 1, skin = SKIN.tan, top = C.cream, bottom = lite(top, 0.3), vest, shawl, print, back = [-8, -20, -7, -14], front = [8, -21, 9, -15], hold = '', walk = 0, fem = false, kid = false, shoes = '#5b2c14', head: hd = {} } = o;
  const D = dark(top, 0.3), bd = dark(bottom, 0.28);
  const arm = ([ex, ey, hx, hy], sx) => { const m = [ex + (hx - ex) * 0.66, ey + (hy - ey) * 0.66]; return l(`M${sx},-27 Q${ex},${ey} ${hx},${hy}`, INK, 3.4) + l(`M${m} L${hx},${hy}`, skin[0], 2) + l(`M${sx},-27 Q${ex},${ey} ${m}`, sx < 0 ? D : top, 4.8 - (kid ? 1 : 0)) + c(hx, hy, 1.7, skin[0], 0.7); };
  const leg = (lx, k, col) => p(`M${lx - 2.6},-14 q-1,6 ${k - 0.4},12 h5 q1.4,-6 ${1 - k * 0.6},-12Z`, col, 0.9) + p(`M${lx - 2.6 + k},-1.8 h5 q2.6,.8 2.4,2 h-7.4Z`, shoes, 0.7);
  const body = back && arm(back, -4);
  const kameez = p(`M-5,-29 Q0,-31 5,-29 Q6.6,-24 6,-20 L${8.2 + walk * 0.4},-8.6 Q0,-6.6 ${-8.2 + walk * 0.4},-8.6 L-6,-20 Q-6.6,-24 -5,-29Z`, top, 1.2) + p(`M2.4,-29.6 L5,-29 Q6.6,-24 6,-20 L${8 + walk * 0.4},-8.7 L3,-7.8 Q5,-18 2.4,-29.6Z`, D, 0, INK, 'opacity=".6"') + l('M-3,-20 q-1.4,6 -2,11 M.6,-18 v9', D, 0.6) + l('M0,-29 v7', D, 0.6);
  return at(x, y, [s * dir, s], 0, hd.behind ?? '', body, leg(-2.6, -walk, bd), leg(2.6, walk, bottom), kameez, print ?? '',
    vest ? p('M-5,-29 L-1.4,-29.6 L-.6,-17 L-6.4,-16.6 Q-6.8,-24 -5,-29Z M5,-29 L1.6,-29.6 L.8,-17 L6.4,-16.6 Q6.8,-24 5,-29Z', vest, 0.8) + l('M-1.2,-28 l.4,10 M1.6,-28 l-.6,10', C.gold, 0.5, 'stroke-dasharray=".6 .9"') : '',
    shawl ? p('M-5.6,-30 Q0,-24 5.6,-30 L6.6,-26 Q1,-20 -3,-22 L-6,-12 L-8.4,-13 Q-8,-24 -5.6,-30Z', shawl, 0.8) + l('M-5,-28 Q1,-21.6 6.2,-26.8', C.gold, 0.5) : '',
    p('M-1.6,-31.6 h3.4 l.6,3 q-2,1.6 -4.4,0Z', skin[1], 0.7), at(0, -35, kid ? 1.15 : 1, 0, face({ skin, fem, ...hd })), front && arm(front, 4), hold && front ? at(front[2], front[3], 1, 0, hold) : hold);
}

// ---------- jokes ----------
/** Parts of a joke. Give `out` the CSS in MOVES plus your own @keyframes. Times are in seconds. */
export const act = (cls, ...kids) => g(`class="${cls}"`, kids);
/** Shown from time t on, or only until time t. */
export const later = (t, ...kids) => g(`class="on" style="animation-delay:${t}s"`, kids);
export const until = (t, ...kids) => g(`class="off" style="animation-delay:${t}s"`, kids);
/** Springs up out of the point x, y. */
export const pop = (t, x, y, ...kids) => g(`class="pop" style="animation-delay:${t}s;transform-origin:${f1(x)}px ${f1(y)}px"`, kids);
export const MOVES = '.on{animation:on .01s both}@keyframes on{from{opacity:0}}.off{animation:off .01s both}@keyframes off{to{opacity:0}}.pop{animation:pop .35s cubic-bezier(.3,1.7,.5,1) both}@keyframes pop{from{transform:scale(0)}}';
/** Speech bubble, its tail ending at x, y. Pictures go inside, around 0, 0. `turn` -1 puts the tail on the right. */
export const bubble = (x, y, w, h, turn, ...kids) => {
  const cx = x + turn * w * 0.42, cy = y - h * 0.5 - 13, a = w / 2, b = h / 2;
  return p(`M${x},${y} L${x + turn * 3},${cy + b * 0.8} C${cx - turn * a * 1.25},${cy + b * 0.5} ${cx - turn * a * 1.2},${cy - b} ${cx},${cy - b} C${cx + turn * a * 1.25},${cy - b} ${cx + turn * a * 1.25},${cy + b} ${cx},${cy + b} Q${cx - turn * a * 0.3},${cy + b} ${x + turn * 11},${cy + b * 0.96}Z`, '#fffaf0', 2.4) + at(cx, cy, 1, 0, kids);
};
/** A game banknote, 16 wide. */
export const note = (col = '#4fa86a') => r(-8, -4.5, 16, 9, col, 1, 0.8) + r(-6.6, -3.1, 13.2, 6.2, 'none', 0.5, 0.4, lite(col, 0.6)) + c(0, 0, 2.2, lite(col, 0.6), 0.4) + dots([[-4.6, 0], [4.6, 0]], 1, lite(col, 0.6));
