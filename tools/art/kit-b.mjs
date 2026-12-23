// Drawing helpers for the Multan, Islamabad and (second half) Faisalabad place pictures.
// People are drawn 100 units tall with their feet at 0,0, then scaled. Light comes from the upper left.
import { writeFileSync } from 'node:fs';

export const INK = '#1a1310';
export const C = {
  red: '#e4382b', gold: '#f7a81b', green: '#1fa35a', blue: '#2a5bd7', pink: '#e5408b', cream: '#fff3da', teal: '#17a3b8',
  night: '#0f2322', wood: '#8a4a22', brick: '#c8553a', skin: ['#c98a5a', '#b87545', '#dda670', '#9a5c36', '#e8b78a'],
};

export const n = (v) => {
  const r = Math.round(v * 10) / 10;
  return r === 0 ? '0' : String(r).replace(/^(-?)0\./, '$1.');
};
const short = n;
const P = (x, y) => `${n(x)} ${n(y)}`;
export const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---------- colour ----------
const rgb = (h) => {
  const s = h.length === 4 ? h.replace(/[^#]/g, '$&$&') : h;
  return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
};
export const mix = (a, b, t) => {
  const [p, q] = [rgb(a), rgb(b)];
  return `#${p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};
/** Shadows lean to violet and lights to warm cream, as on hand-painted cinema boards. */
export const dark = (c, t = 0.35) => mix(c, '#2b0f45', t);
export const light = (c, t = 0.35) => mix(c, '#fff4c8', t);

// ---------- marks ----------
const attrs = (o = {}) => Object.entries(o).map(([k, v]) => ` ${k}="${v}"`).join('');
// The root group has fill none, ink strokes and stroke width 0, so marks only write what differs.
const paint = (fill, w, ink) => `${fill ? ` fill="${fill}"` : ''}${w && ink !== INK ? ` stroke="${ink}"` : ''}${w ? ` stroke-width="${n(w)}"` : ''}`;
export const p = (d, fill, w = 0, ink = INK, o) => `<path d="${d}"${paint(fill, w, ink)}${attrs(o)}/>`;
export const ln = (d, w = 0.8, ink = INK, o) => p(d, null, w, ink, o);
export const c = (x, y, r, fill, w = 0, ink = INK, o) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}"${paint(fill, w, ink)}${attrs(o)}/>`;
export const e = (x, y, rx, ry, fill, w = 0, ink = INK, o) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}"${paint(fill, w, ink)}${attrs(o)}/>`;
export const r = (x, y, w, h, fill, sw = 0, ink = INK, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${paint(fill, sw, ink)}${attrs(o)}/>`;
export const g = (inner, o) => (o ? `<g${attrs(o)}>${inner}</g>` : inner);
/** Round dots in one path: a zero-length line with a round cap, the cheapest circle there is. */
export const dots = (pts, size, col) => ln(pts.map(([x, y]) => `M${P(x, y)}h0`).join(''), size, col);
export const at = (x, y, s = 1, rot = 0, inner = '', cls) =>
  `<g${cls ? ` class="${cls}"` : ''} transform="translate(${P(x, y)})${rot ? ` rotate(${n(rot)})` : ''}${s !== 1 ? ` scale(${Array.isArray(s) ? s.map((v) => Math.round(v * 1000) / 1000).join(' ') : Math.round(s * 1000) / 1000})` : ''}">${inner}</g>`;
export const poly = (pts, close = true) => `M${pts.map(([x, y]) => P(x, y)).join('L')}${close ? 'Z' : ''}`;
export const times = (count, f) => Array.from({ length: count }, (_, i) => f(i)).join('');

/** A soft curve through points. */
export function curve(pts, closed = false, k = 6) {
  const m = pts.length;
  const q = (i) => (closed ? pts[(i + m) % m] : pts[Math.max(0, Math.min(m - 1, i))]);
  let d = `M${P(...pts[0])}`;
  for (let i = 0; i < (closed ? m : m - 1); i++) {
    const [a, b, s, t] = [q(i - 1), q(i), q(i + 1), q(i + 2)];
    d += `C${P(b[0] + (s[0] - a[0]) / k, b[1] + (s[1] - a[1]) / k)} ${P(s[0] - (t[0] - b[0]) / k, s[1] - (t[1] - b[1]) / k)} ${P(...s)}`;
  }
  return d + (closed ? 'Z' : '');
}
/** A limb, tail or trunk: a centre line with a half-width at each point. */
export function tube(pts, half) {
  const side = pts.map(([x, y], i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [nx, ny] = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
    const w = half[i] ?? half.at(-1);
    return [[x + nx * w, y + ny * w], [x - nx * w, y - ny * w]];
  });
  const one = curve(side.map((s) => s[0]));
  const two = curve(side.map((s) => s[1]).reverse());
  return `${one}A${n(half.at(-1))} ${n(half.at(-1))} 0 0 0 ${two.slice(1)}A${n(half[0])} ${n(half[0])} 0 0 0 ${P(...side[0][0])}Z`;
}
/** The darker strip along the side of a tube that faces away from the light. */
export function shade(pts, half, inset = 0.8) {
  const [a, b] = [pts[0], pts.at(-1)];
  const k = -(b[1] - a[1]) * 1 + (b[0] - a[0]) * 1.2 > 0 ? 1 : -1;
  const rail = (t) => pts.map(([x, y], i) => {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1;
    const w = t(half[i] ?? half.at(-1)) * k;
    return [x - ((p1[1] - p0[1]) / len) * w, y + ((p1[0] - p0[0]) / len) * w];
  });
  return `${curve(rail((w) => w - inset))}L${curve(rail((w) => w * 0.3)).slice(1) && curve(rail((w) => w * 0.3).reverse()).slice(1)}Z`;
}
/** A limb with ink, shadow and an open end where it joins the body. */
export const limb = (pts, half, col, lw, inside = '', seam = false) =>
  p(tube(pts, half), col, lw) + p(shade(pts, half, lw * 0.5), dark(col, 0.32)) + inside + (seam ? c(pts[0][0] + seam[0], pts[0][1] + seam[1], half[0] * 0.9, col) : '');
/** Elbow or knee for a limb of two bones. */
export function joint([x, y], [hx, hy], a, b, bend = 1) {
  const dx = hx - x, dy = hy - y;
  const d = Math.min(a + b - 0.1, Math.max(2, Math.hypot(dx, dy)));
  const u = (a * a - b * b + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, a * a - u * u)) * bend;
  const len = Math.hypot(dx, dy) || 1;
  return [x + (dx / len) * u - (dy / len) * h, y + (dy / len) * u + (dx / len) * h];
}

const ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
/** Writes the same path in fewer letters: few decimals, and whichever of relative or absolute is shorter. */
export function tidy(d, whole = false, size = 1) {
  const n = (v) => (whole ? String(Math.round(v) || 0) : short(v));
  const words = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g);
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, ox = 0, oy = 0, last = '', out = '';
  const join1 = (list) => list.reduce((t, v) => t + (t && !v.startsWith('-') && !(v.startsWith('.') && /\.\d*$/.test(t)) ? ' ' : '') + v, '');
  while (i < words.length) {
    if (/[a-zA-Z]/.test(words[i])) cmd = words[i++];
    const up = cmd.toUpperCase(), rel = cmd !== up;
    if (up === 'Z') { out += 'Z'; last = 'Z'; x = sx; y = sy; ox = Number(n(sx)); oy = Number(n(sy)); continue; }
    const v = words.slice(i, (i += ARGS[up])).map((q, k) => Number(q) * (up !== 'A' || k < 2 || k > 4 ? size : 1));
    const isX = (k) => (up === 'H' ? true : up === 'V' ? false : up === 'A' ? k === 5 : k % 2 === 0);
    const point = (k) => up !== 'A' || k > 4;
    const abs = v.map((q, k) => (rel && point(k) ? q + (isX(k) ? x : y) : q));
    const a1 = abs.map(n), r1 = abs.map((q, k) => (point(k) ? n(Number(n(q)) - (isX(k) ? ox : oy)) : n(q)));
    if (up === 'H') x = abs[0]; else if (up === 'V') y = abs[0]; else [x, y] = abs.slice(-2);
    if (up === 'H') ox = Number(n(x)); else if (up === 'V') oy = Number(n(y)); else { ox = Number(n(x)); oy = Number(n(y)); }
    if (up === 'M') { [sx, sy] = [x, y]; }
    const write = (letter, list) => { const t = join1(list); const same = letter === last || (letter === 'L' && last === 'M') || (letter === 'l' && last === 'm'); return same && up !== 'M' ? (t.startsWith('-') ? t : ` ${t}`) : letter + t; };
    const tries = [[up, a1], [up.toLowerCase(), r1]];
    if (up === 'L' && r1[1] === '0') tries.push(['h', [r1[0]]], ['H', [a1[0]]]);
    if (up === 'L' && r1[0] === '0') tries.push(['v', [r1[1]]], ['V', [a1[1]]]);
    if (out === '') tries.length = 1;
    const [best] = tries.map(([letter, q]) => [letter, write(letter, q)]).sort((q, t) => q[1].length - t[1].length);
    out += best[1];
    last = best[0];
    if (cmd === 'M') cmd = 'L'; else if (cmd === 'm') cmd = 'l';
  }
  return out;
}

/** Whole numbers only: for figures drawn in big units and shown small, where nobody can see the difference. */
export const coarse = (body) => body.replace(/ d="([^"]+)"/g, (_, d) => ` d="${tidy(d, true)}"`);
/** For a mass of plain paths in picture units: drops what lies outside, keeps the rest on a half-unit grid. */
export function mass(body, size = 2, box = [0, 0, 240, 180]) {
  const kept = body.replace(/<path d="([^"]+)"([^>]*)\/>/g, (_, d, rest) => {
    const parts = d.split(/(?=M)/).filter((part) => {
      const v = (part.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
      if (/[a-z]/.test(part.replace(/[zZ]/g, ''))) return v[0] > box[0] - 20 && v[0] < box[2] + 20 && v[1] < box[3] + 20;
      const xs = v.filter((_, i) => i % 2 === 0), ys = v.filter((_, i) => i % 2);
      return Math.max(...xs) > box[0] && Math.min(...xs) < box[2] && Math.max(...ys) > box[1] && Math.min(...ys) < box[3];
    });
    return parts.length ? `<path d="${tidy(parts.join(''), true, size)}"${rest.replace(/stroke-width="([^"]+)"/, (_, w) => `stroke-width="${n(w * size)}"`)}/>` : '';
  });
  return kept && `<g transform="scale(${n(1 / size) === '.3' ? .25 : n(1 / size)})">${kept}</g>`;
}
/** Moves repeated paint (fill, stroke, width) into short classes. Class names carry a code of their own for each picture. */
export function squeeze(body, id) {
  const tag = /<(path|circle|ellipse|rect|use)( [^>]*?)\/>/g;
  const split = (rest) => {
    const look = [], other = [];
    for (const [whole, key, value] of rest.matchAll(/ ([\w-]+)="([^"]*)"/g)) (['fill', 'stroke', 'stroke-width'].includes(key) ? look : other).push([whole, key, value]);
    return [look.sort((q, t) => (q[1] < t[1] ? -1 : 1)), other];
  };
  const code = `${id[0]}${[...id].reduce((h, q) => (h * 31 + q.charCodeAt(0)) % 1296, 7).toString(36).padStart(2, '0')}`;
  const names = new Map(), rules = [];
  const css = (key) => [...key.matchAll(/ ([\w-]+)="([^"]*)"/g)].map((q) => `${q[1]}:${q[2]}`).join(';');
  const give = (count, least) => {
    for (const [key, many] of [...count].sort((q, t) => t[1] * t[0].length - q[1] * q[0].length)) {
      if (many < least || many * (key.length - 7) < css(key).length + 9) continue;
      const name = code + names.size.toString(36);
      names.set(key, name);
      rules.push(`.${name}{${css(key)}}`);
    }
  };
  const looks = [...body.matchAll(tag)].map((m) => split(m[2])[0].map((q) => q[0])).filter((q) => q.length);
  const tally = (keys) => keys.reduce((m, key) => m.set(key, (m.get(key) ?? 0) + 1), new Map());
  give(tally(looks.filter((q) => q.length > 1).map((q) => q.join(''))), 4);
  give(tally(looks.filter((q) => !names.has(q.join(''))).flat()), 2);
  const out = body.replace(tag, (whole, name, rest) => {
    const [look, other] = split(rest);
    if (!look.length || other.some((q) => q[1] === 'class')) return whole;
    const all = names.get(look.map((q) => q[0]).join(''));
    const cls = all ? [all] : look.map((q) => names.get(q[0])).filter(Boolean);
    const left = all ? '' : look.filter((q) => !names.has(q[0])).map((q) => q[0]).join('');
    return `<${name}${other.map((q) => q[0]).join('')}${left}${cls.length ? ` class="${cls.join(' ')}"` : ''}/>`;
  });
  return [out, rules.join('')];
}

// ---------- one picture ----------
export class Art {
  constructor(id, seed = 1) {
    this.id = id;
    this.defs = [];
    this.count = 0;
    this.rand = rng(seed);
    /** Small far-off figures: flat shapes with ink, no clipped shading. */
    this.lite = false;
  }
  uid() { return `${this.id}-${(this.count++).toString(36)}`; }
  def(make) { const id = this.uid(); this.defs.push(make(id)); return id; }
  between(a, b) { return a + this.rand() * (b - a); }
  pick(list) { return list[Math.floor(this.rand() * list.length)]; }
  /** Store something once, stamp it many times. */
  stamp(inner) { const id = this.def((i) => `<g id="${i}">${inner}</g>`); return (x, y, s = 1, rot = 0, o) => `<use href="#${id}" transform="translate(${P(x, y)})${rot ? ` rotate(${n(rot)})` : ''}${s !== 1 ? ` scale(${Array.isArray(s) ? s.map((v) => Math.round(v * 1000) / 1000).join(' ') : Math.round(s * 1000) / 1000})` : ''}"${attrs(o)}/>`; }
  pattern(w, h, inner, o = {}) { return `url(#${this.def((i) => `<pattern id="${i}" width="${n(w)}" height="${n(h)}" patternUnits="userSpaceOnUse"${attrs(o)}>${inner}</pattern>`)})`; }
  fade(stops, dir = [0, 0, 0, 1]) {
    return `url(#${this.def((i) => `<linearGradient id="${i}" x1="${dir[0]}" y1="${dir[1]}" x2="${dir[2]}" y2="${dir[3]}">${stops.map(([o, col, a]) => `<stop offset="${o}" stop-color="${col}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`)})`;
  }
  glow(stops, o = {}) {
    return `url(#${this.def((i) => `<radialGradient id="${i}"${attrs(o)}>${stops.map(([at1, col, a]) => `<stop offset="${at1}" stop-color="${col}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`)})`;
  }
  clip(d, inner) { return `<g clip-path="url(#${this.def((i) => `<clipPath id="${i}"><path d="${d}"/></clipPath>`)})">${inner}</g>`; }
  /** A shape with a shadow side, a lit edge, painted detail inside it and an ink outline on top. */
  solid(d, fill, { w = 1.6, sh = dark(fill.startsWith('#') ? fill : '#888888'), hi, dx = -1.6, dy = -1.2, inside = '', ink = INK } = {}) {
    if (this.lite) return p(d, fill, w, ink) + (this.liteInside ? inside : '');
    const id = this.def((i) => `<clipPath id="${i}"><path id="${i}p" d="${d}"/></clipPath>`);
    const use = (rest) => `<use href="#${id}p"${rest}/>`;
    return `<g clip-path="url(#${id})">${use(` fill="${sh}"`)}${use(` fill="${fill}" transform="translate(${P(dx, dy)})"`)}${inside}${hi ? use(` stroke="${hi}" stroke-width="${n(w * 0.9)}" transform="translate(${P(w * 0.75, w * 0.75)})"`) : ''}</g>${w ? use(`${ink !== INK ? ` stroke="${ink}"` : ''} stroke-width="${n(w)}"`) : ''}`;
  }
  svg(body, css = '') {
    // defs sit inside the group so that pattern contents get the same defaults
    const drawn = `<g fill="none" stroke="${INK}" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"><defs>${this.defs.join('')}</defs>${body}</g>`.replace(/ d="([^"]+)"/g, (_, d) => ` d="${tidy(d)}"`);
    const [out, rules] = squeeze(drawn.replace(/\) (?=rotate|scale)/g, ')').replace(/(translate|scale|rotate)\(([^)]*)\)/g, (_, f, v) => `${f}(${v.replace(/ -/g, '-').replace(/\b0\./g, '.')})`).replace(/ transform="translate\(0 0\)"/g, ''), this.id);
    return `<svg xmlns="http://www.w3.org/2000/svg" id="${this.id}" viewBox="0 0 240 180"><style>${rules}${css.replace(/\s*\n\s*/g, '')}</style>${this.still ? `<g id="${this.id}-still"/>` : ''}${out}</svg>`;
  }
  /**
   * Saves a joke. `<file>#<place id>-still` shows its last frame at once: browsers do not pass the reduced-motion setting on to a
   * picture inside <img>, so the page asks for the still through the address instead.
   */
  joke(body, css) {
    this.still = true;
    this.save(body, `${css}:target~g *{animation-delay:-99s!important}`);
  }
  save(body, css) {
    const out = this.svg(body, css);
    const name = css ? `${this.id}-egg` : this.id;
    writeFileSync(new URL(`../../public/art/${name}.svg`, import.meta.url), out);
    const shapes = (out.match(/<(path|circle|ellipse|rect|use)\b/g) ?? []).length;
    console.log(`${name}: ${(out.length / 1000).toFixed(1)} kB, ${shapes} shapes${out.length > (css ? 90000 : 60000) ? '  TOO BIG' : ''}`);
  }
}

// ---------- faces ----------
const HAIR = '#2a1a1c';
/** Head centred on 0,0, about 26 wide and 30 tall. turn -1..1 looks left or right. */
export function head(a, o = {}) {
  const { skin = C.skin[0], turn = 0, look = [turn, 0], eyes = 'open', mouth = 'smile', brow = 0, hair = 'short', hairColor = HAIR, hat, hatColor = C.red, stache, beard, glasses, lady, kid, lw = 1.6, rim = '#7fd6d0', dupatta, blush = true, nose = 1 } = o;
  const T = turn * 3.4;
  const sk = dark(skin, 0.32), hl = light(skin, 0.45);
  const fine = Math.min(1, lw * 0.6);
  let out = '';
  // ears
  if (!dupatta) for (const side of [-1, 1]) if (turn * side < 0.75) out += e(side * 12.4 - T * 0.4, 0.5, 2.9, 4, side < 0 ? skin : sk, lw * 0.7) + ln(`M${n(side * 12.8 - T * 0.4)} -1.2q${n(side * 1)} 1.8 ${n(-side * 0.4)} 3.2`, fine * 0.7, dark(skin, 0.6));
  if (lady && !kid && !dupatta) out += c(-12.8 - T * 0.4, 6, 1.7, C.gold, 0.5);
  // face
  const faceD = lady ? 'M-11.8 -4C-12 -16 12 -16 11.8 -4C11.6 5 6.5 14 0 14.4C-6.5 14 -11.6 5 -11.8 -4Z' : 'M-12 -4C-12.4 -16 12.4 -16 12 -4C12 5 9.4 14.4 0 15C-9.4 14.4 -12 5 -12 -4Z';
  const rich = !a.lite;
  let skinInside = `<path d="M9 -10Q14 2 5 14" fill="none" stroke="${rim}" stroke-width="1.5" opacity=".55"/>` + p(`M${n(-8 + T)} -9q-2.5 3 -1.6 7`, null, 1.8, hl, { opacity: 0.8 });
  if (blush) skinInside += e(-6.5 + T, 5, 3, 2, lady ? '#e8527a' : '#e2603f', 0, INK, { opacity: 0.35 }) + e(6.5 + T, 5, 3, 2, lady ? '#c23a6a' : '#b5402f', 0, INK, { opacity: 0.35 });
  if (beard === 'stubble') skinInside += p('M-13 3Q-6 8 0 7Q6 8 13 3L12 17L-12 17Z', '#3a2a35', 0, INK, { opacity: 0.35 });
  out += a.solid(faceD, skin, { w: lw, sh: sk, dx: -3.2 + T * 0.6, dy: -1.4, inside: skinInside });
  if (beard === 'full') {
    const col = o.beardColor ?? hairColor;
    out += p(`M-12 0C-13 9 -9 19 0 21C9 19 13 9 12 0C10.5 5 8 6.4 ${n(4 + T)} 6.2Q${n(T)} 4.6 ${n(-4 + T)} 6.2C-8 6.4 -10.5 5 -12 0Z`, col, lw * 0.8) + ln('M-8 9q2 5 4 8M-3 11q1 4 2 7M4 11q-1 4 -1 7M8 9q-1 4 -3 7', fine * 0.7, light(col, 0.3));
  }
  // eyes
  const ex = [-4.9 + T, 4.9 + T];
  ex.forEach((x, i) => {
    const near = i === 0 ? -1 : 1;
    if (eyes === 'happy') out += ln(`M${n(x - 3)} 0Q${n(x)} -4.6 ${n(x + 3)} 0`, lw);
    else if (eyes === 'shut') out += ln(`M${n(x - 3)} -2Q${n(x)} 1.4 ${n(x + 3)} -2`, lw * 0.9) + ln(`M${n(x - 2)} .2l-.6 1M${n(x)} .6v1M${n(x + 2)} .2l.6 1`, fine * 0.6);
    else if (eyes === 'dizzy') out += c(x, -1.6, 4, '#fff', lw * 0.6) + ln(`M${n(x)} -1.6q1 -1 1.2 .4q-.6 1.7 -2.2 .8q-1.6 -2 .6 -3.4q3 -.6 3.2 2`, fine);
    else {
      const wide = eyes === 'wide';
      const [rx, ry] = wide ? [3.7, 4.5] : [3.1, 3.1];
      out += e(x, -1.6, rx, ry, '#fffaf0', lw * 0.45);
      out += c(x + look[0] * 1.3, -1.5 + look[1] * 1.5, wide ? 1.4 : 1.9, lady ? '#3b2015' : '#22130f') + c(x + look[0] * 1.3 - 0.6, -2.2 + look[1] * 1.5, 0.6, '#fff');
      if (eyes === 'narrow') out += p(`M${n(x - 3.6)} -1.8Q${n(x)} -2.6 ${n(x + 3.6)} -1.8L${n(x + 3.4)} -5L${n(x - 3.4)} -5Z`, skin) + ln(`M${n(x - 3.5)} -1.8Q${n(x)} -2.6 ${n(x + 3.5)} -1.8`, lw * 0.8);
      else out += ln(`M${n(x - rx - 0.2)} ${n(-1.8)}Q${n(x)} ${n(-1.6 - ry * 1.5)} ${n(x + rx + 0.2)} -1.8${lady ? `l${n(near * 1.8)} -1.6` : ''}`, lw * 0.75);
      if (lady) out += ln(`M${n(x - 3)} -.2Q${n(x)} 2.4 ${n(x + 3)} -.2`, fine * 0.8);
    }
    const lift = eyes === 'wide' ? -3.6 : 0;
    out += ln(`M${n(x - 3.8)} ${n(-6.6 + lift + (i ? brow : 0) * 1)}Q${n(x)} ${n(-9.6 + lift)} ${n(x + 3.8)} ${n(-6.6 + lift + (i ? 0 : brow))}`, lady ? lw * 0.7 : lw * 1.25, hairColor === HAIR ? INK : dark(hairColor, 0.3));
  });
  if (glasses) out += ex.map((x) => e(x, -1.6, 4.6, 4.4, glasses === 'dark' ? '#16161f' : '#cfeef5', lw * 0.8, glasses === 'dark' ? INK : '#5a3414', glasses === 'dark' ? {} : { 'fill-opacity': 0.35 }) + (glasses === 'dark' ? ln(`M${n(x - 2.4)} -3l2 -1.4`, 1, '#fff') : '')).join('') + ln(`M${n(-0.6 + T)} -2h1.2M${n(-9.4 + T)} -2.4L-12.6 -3`, lw * 0.7, glasses === 'dark' ? INK : '#5a3414');
  // nose, seen a little from the side
  const s = turn < 0 ? -1 : 1, nx = T * 1.25;
  if (lady) out += ln(`M${n(nx + s * 0.6)} .6q${n(s * 2.4)} 3.4 ${n(-s * 1.4)} 4`, lw * 0.6) + (kid ? '' : c(nx - s * 1.6, 3.8, 0.7, '#ffe27a', 0.3));
  else out += p(`M${n(nx - s * 0.6)} -1.4C${n(nx + s * 1.4)} 1 ${n(nx + s * 4.6 * nose)} 3.2 ${n(nx + s * 3 * nose)} 5.2C${n(nx + s)} 6.8 ${n(nx - s * 2.6)} 6.2 ${n(nx - s * 2.8)} 4.4`, mix(skin, '#d8502f', 0.22), lw * 0.65) + ln(`M${n(nx - s * 0.2)} 2.6l${n(s * 1.2)} .9`, 1.1, hl);
  // mouth
  const m = T * 0.9;
  const my = stache ? 10 : 9.2;
  if (mouth === 'smile') out += ln(`M${n(m - 4)} ${n(my - 0.8)}Q${n(m)} ${n(my + 3)} ${n(m + 4.2)} ${n(my - 1.2)}`, lw * 0.75, lady ? '#a3123a' : INK) + (lady ? p(`M${n(m - 2.8)} ${n(my)}Q${n(m)} ${n(my - 1.6)} ${n(m + 2.8)} ${n(my)}Q${n(m)} ${n(my + 3)} ${n(m - 2.8)} ${n(my)}Z`, '#d41f4c', 0.4) : '');
  else if (mouth === 'grin') out += p(`M${n(m - 5.4)} ${n(my - 2)}Q${n(m)} ${n(my - 0.6)} ${n(m + 5.4)} ${n(my - 2.2)}Q${n(m + 4.4)} ${n(my + 4.4)} ${n(m)} ${n(my + 4.4)}Q${n(m - 4.4)} ${n(my + 4.4)} ${n(m - 5.4)} ${n(my - 2)}Z`, '#6d1220', lw * 0.7) + p(`M${n(m - 4.6)} ${n(my - 1.5)}Q${n(m)} ${n(my - 0.3)} ${n(m + 4.6)} ${n(my - 1.7)}L${n(m + 3.9)} ${n(my + 0.8)}Q${n(m)} ${n(my + 1.8)} ${n(m - 3.9)} ${n(my + 0.9)}Z`, '#fffdf2') + e(m, my + 3.3, 2.2, 1, '#e8615f');
  else if (mouth === 'shout') out += p(`M${n(m - 4.4)} ${n(my - 2.4)}Q${n(m)} ${n(my - 4.4)} ${n(m + 4.4)} ${n(my - 2.4)}Q${n(m + 5)} ${n(my + 5)} ${n(m)} ${n(my + 5.4)}Q${n(m - 5)} ${n(my + 5)} ${n(m - 4.4)} ${n(my - 2.4)}Z`, '#6d1220', lw * 0.7) + p(`M${n(m - 3.6)} ${n(my - 2.4)}Q${n(m)} ${n(my - 3.8)} ${n(m + 3.6)} ${n(my - 2.4)}l-.4 1.8h-6.4Z`, '#fffdf2') + e(m, my + 3.4, 2.8, 1.6, '#e8615f');
  else if (mouth === 'ooh') out += e(m, my + 0.6, 2.1, 2.7, '#6d1220', lw * 0.7);
  else if (mouth === 'sad') out += ln(`M${n(m - 3.6)} ${n(my + 1.8)}Q${n(m)} ${n(my - 2)} ${n(m + 3.6)} ${n(my + 1.8)}`, lw * 0.8);
  else if (mouth === 'tongue') out += ln(`M${n(m - 4)} ${n(my)}Q${n(m)} ${n(my + 2.4)} ${n(m + 4.2)} ${n(my - 0.6)}`, lw * 0.75) + p(`M${n(m + 0.4)} ${n(my + 1.2)}Q${n(m + 1)} ${n(my + 5.6)} ${n(m + 3)} ${n(my + 5)}Q${n(m + 4.8)} ${n(my + 4)} ${n(m + 3.6)} ${n(my + 0.2)}Z`, '#f0686a', lw * 0.6);
  else if (mouth === 'smirk') out += ln(`M${n(m - 3)} ${n(my + 0.6)}Q${n(m + 1)} ${n(my + 1.8)} ${n(m + 4.4)} ${n(my - 1.8)}q1 -.6 .6 -1.6`, lw * 0.75);
  else out += ln(`M${n(m - 3.4)} ${n(my + 0.4)}h6.8`, lw * 0.8);
  if (stache) {
    const col = o.stacheColor ?? hairColor, y = 6.4;
    const shape = {
      handlebar: (k) => `M${n(m)} ${n(y - 0.6)}C${n(m + k * 3)} ${n(y - 2)} ${n(m + k * 6)} ${n(y - 0.4)} ${n(m + k * 8)} ${n(y + 1)}C${n(m + k * 11)} ${n(y + 2.4)} ${n(m + k * 13)} ${n(y - 1)} ${n(m + k * 11.4)} ${n(y - 3)}C${n(m + k * 15)} ${n(y - 1.4)} ${n(m + k * 13)} ${n(y + 4.8)} ${n(m + k * 8)} ${n(y + 4.2)}C${n(m + k * 4)} ${n(y + 4)} ${n(m + k * 2)} ${n(y + 3.4)} ${n(m)} ${n(y + 1.8)}Z`,
      thick: (k) => `M${n(m)} ${n(y - 0.8)}C${n(m + k * 4)} ${n(y - 1.6)} ${n(m + k * 7)} ${n(y)} ${n(m + k * 7.4)} ${n(y + 3.6)}C${n(m + k * 5)} ${n(y + 2.6)} ${n(m + k * 2)} ${n(y + 3.6)} ${n(m)} ${n(y + 2)}Z`,
      thin: (k) => `M${n(m)} ${n(y + 0.2)}C${n(m + k * 3)} ${n(y - 0.4)} ${n(m + k * 5)} ${n(y + 0.8)} ${n(m + k * 6.4)} ${n(y + 2.4)}C${n(m + k * 4)} ${n(y + 1.6)} ${n(m + k * 2)} ${n(y + 2)} ${n(m)} ${n(y + 1.4)}Z`,
    }[stache];
    out += p(shape(-1) + shape(1), col, fine * 0.7) + ln(`M${n(m - 2)} ${n(y)}q-3 .2 -4.6 2M${n(m + 2)} ${n(y)}q3 .2 4.6 2`, 0.6, light(col, 0.35));
  }
  // hair
  const shine = light(hairColor, 0.38);
  if (!hat && !dupatta) {
    if (hair === 'short') out += p('M-12.8 0C-15.6 -13 -9 -19.4 .6 -19C10.6 -19.4 15.4 -13 12.8 0L10.9 -2C11.4 -7.6 9 -10 5 -10.8C-1 -8.6 -7 -9.6 -10.2 -7.2L-11 -1.6Z', hairColor, lw) + ln('M-9 -13q3 -3.4 8 -3.6M-6 -11.4q4 -2.6 9 -2.4M6 -14.6q3 .8 4 3.4', fine, shine);
    if (hair === 'quiff') out += p('M-12.8 0C-14.4 -9 -12.6 -14 -9 -16C-8 -23 4 -25.6 12.4 -20.4C10.8 -20.4 11 -19 13 -16.4C15 -12 14 -6 12.8 0L10.9 -2C11.4 -8 9.4 -11 7 -12.2C0 -9 -6 -11 -9.6 -10.6C-11 -7 -11 -5 -11 -1.6Z', hairColor, lw) + ln('M-6 -15.8q6 -5.6 14 -3.6M-5 -13.4q6 -3.4 12 -2.8', fine, shine);
    if (hair === 'curly') out += p(`M-12.6 0a4 4 0 0 1 -2 -6a4.4 4.4 0 0 1 2 -7.4a4.6 4.6 0 0 1 6.4 -4.6a5 5 0 0 1 8 -.8a4.8 4.8 0 0 1 7.6 2.6a4.4 4.4 0 0 1 3.6 7a4.2 4.2 0 0 1 -.6 8.4L10.9 -2Q11 -8 7 -9.4a3 3 0 0 1 -4.6 -.4a3.2 3.2 0 0 1 -5 .4a3 3 0 0 1 -4 1Q-11 -6 -11 -1.6Z`, hairColor, lw) + ln('M-9 -13a2.4 2.4 0 0 1 4 -1.6M-1 -15.4a2.4 2.4 0 0 1 4.4 0M6.6 -13a2.4 2.4 0 0 1 3.4 2', fine, shine);
    if (hair === 'bald') out += p('M-12.4 1C-15.4 -4 -14 -9 -11.4 -9.6L-11 -1.6ZM12.4 1C15.4 -4 14 -9 11.4 -9.6L11 -1.6Z', hairColor, lw * 0.8) + ln('M-5 -12.6q3 -1.6 6 -1', 1.4, '#fff', { opacity: 0.7 });
    if (hair === 'plait') out += p('M-12.4 1C-15.4 -13 -9 -19 0 -19C9 -19 15.4 -13 12.4 1L10.6 -2C10 -8 5 -12.6 .4 -14C-5 -12 -10 -8 -10.6 -2Z', hairColor, lw) + ln('M0 -18.4L.4 -14M-8 -13q2 -3 5 -4M8 -13q-2 -3 -5 -4', fine, shine);
  }
  if (hair === 'bunches' && !hat && !dupatta) out += [-1, 1].map((q) => p(`M${q * 11} -9C${q * 17} -16 ${q * 24} -10 ${q * 22} -2C${q * 21} 3 ${q * 17} 3 ${q * 17} -1C${q * 16} -5 ${q * 13} -6 ${q * 11} -7Z`, hairColor, lw) + ln(`M${q * 16} -10q${q * 4} 2 ${q * 3} 7`, fine, shine) + p(`M${q * 12} -9l${q * 1} -6l${q * 5} 3l-${q === 1 ? '' : '-'}1.4 4.6Z`, o.ribbon ?? C.pink, lw * 0.7)).join('') + p('M-12.6 0C-15.4 -13 -9 -19 0 -19C9 -19 15.4 -13 12.6 0L10.8 -3Q9 -9 6 -9.6Q2 -7.4 -1 -9.8Q-6 -7.6 -10.8 -3Z', hairColor, lw) + ln('M-8 -13q3 -3.6 7 -3.8M7 -15q3 1.4 4 4', fine, shine);
  if (dupatta) {
    // hair at the parting, then cloth round the face
    out += p('M-11.8 -3C-12.6 -14 -6 -17 0 -17C6 -17 12.6 -14 11.8 -3C9.4 -8 5 -12 .4 -13.4C-4.6 -12 -9.4 -8 -11.8 -3Z', hairColor, lw * 0.7) + ln('M.2 -16.4v3', fine * 0.8, shine);
    const cloth = 'M-13.6 17C-18.6 6 -18 -21 .4 -21.6C18.6 -21 18.8 6 13.8 17C11.4 15.4 10 13 9.6 11C12.8 4 13.6 -14.6 .4 -15.8C-12.8 -14.6 -12.6 4 -9.4 11C-10 13.4 -11.4 15.6 -13.6 17Z';
    out += a.solid(cloth, dupatta, { w: lw, hi: light(dupatta, 0.5), inside: ln('M-10.6 9C-14.4 0 -12.6 -16.6 .4 -17.6C13.6 -16.6 14.6 0 10.8 9', 1.1, C.gold, { 'stroke-dasharray': '1.4 1.3' }) + ln('M-15.6 2q.4 -10 5 -15M15.8 4q.4 -8 -2 -13', fine, dark(dupatta, 0.5)) });
  }
  if (hat) out += HATS[hat](a, hatColor, lw, fine, T);
  return out;
}
const HATS = {
  pagri: (a, col, lw, fine) =>
    p('M9 -8C17 -4 20 6 17 15L12.6 13C14 6 12 0 8 -3Z', dark(col, 0.25), lw * 0.8) +
    a.solid('M-14.4 -5C-18.6 -12 -13 -22 -1 -24C12 -25 19 -15 14.6 -5C9 -10.4 -8 -10.6 -14.4 -5Z', col, { w: lw, hi: light(col, 0.5), inside: ln('M-15 -8Q0 -19 16 -10M-14 -12Q-2 -22 13 -16M-15 -5Q4 -14 12 -22M-9 -20Q2 -14 15 -14', fine, dark(col, 0.5)) + ln('M-12 -9Q-1 -16.6 10 -12.6', 1.2, light(col, 0.6)) }),
  topi: (a, col, lw, fine) =>
    a.solid('M-12.6 -5L-13 -15C-10 -20.6 10 -20.6 13 -15L12.6 -5Q6 -8.6 3.4 -8.4Q0 -13.4 -3.4 -8.4Q-6 -8.6 -12.6 -5Z', col, { w: lw, hi: light(col, 0.5), inside: times(7, (i) => p(`M${n(-11 + i * 3.7)} -14l1.6 2l-1.6 2l-1.6 -2Z`, i % 2 ? C.gold : '#fff')) + ln('M-13 -16.4Q0 -20.4 13 -16.4', 1.1, C.gold) + ln('M-13 -7.4Q-7 -10.4 -4 -10.4Q0 -15 4 -10.4Q7 -10.4 13 -7.4', fine, '#fff') }),
  cap: (a, col, lw, fine, T) =>
    a.solid('M-13 -5C-14.4 -15 -8 -20.4 0 -20.4C8 -20.4 14.4 -15 13 -5Q0 -10 -13 -5Z', col, { w: lw, hi: light(col, 0.5), inside: ln('M0 -20.4Q-1 -14 0 -7.4M-7 -19Q-9 -13 -8 -6M7 -19Q9 -13 8 -6', fine, dark(col, 0.5)) }) + c(0, -20.4, 1.2, light(col, 0.3), lw * 0.6) +
    a.solid(T < 0 ? 'M9 -7Q-6 -12 -18 -7.4Q-22 -4.6 -18 -4Q-8 -6.6 8 -5Z' : 'M-9 -7Q6 -12 18 -7.4Q22 -4.6 18 -4Q8 -6.6 -8 -5Z', dark(col, 0.18), { w: lw }),
  pakol: (a, col, lw, fine) =>
    a.solid('M-13 -8C-14 -17 -8 -21 0 -21C8 -21 14 -17 13 -8Z', col, { w: lw }) + a.solid('M-15 -6.6C-17 -11 -12 -13 0 -13.4C12 -13 17 -11 15 -6.6C10 -8.6 -10 -8.6 -15 -6.6Z', light(col, 0.18), { w: lw, inside: ln('M-14 -9.4Q0 -13 14 -9.4', fine, dark(col, 0.5)) }),
  helmet: (a, col, lw) =>
    a.solid('M-14.4 1C-17 -14 -9 -22 0 -22C9 -22 17 -14 14.4 1L11 1C11 -5 9.6 -8 8 -8.4L-8 -8.4C-9.6 -8 -11 -5 -11 1Z', col, { w: lw, hi: light(col, 0.6), inside: p('M-3 -23h6v15h-6Z', '#fff', 0.5) }),
};

// ---------- hands and bodies ----------
const HAND = {
  fist: (skin, lw) => p('M-1 -3.2C3 -4.8 8 -4.2 8.2 0C8 4 3 4.6 -1 3.2Z', skin, lw) + ln('M4.4 -3.8q1.4 1.6 .6 3.2M6.8 -2.8q.9 1.4 .4 2.6M1 .6q2.4 -.6 4 .8q-.4 1.8 -2.6 1.8', lw * 0.6),
  open: (skin, lw) => p('M-1 -3L2 -3.6L2.6 -7.6Q4 -9 5 -7.4L5.2 -4L9.4 -6.4Q11.2 -6.2 10.4 -4.6L7.6 -2.2L12 -2.8Q13.4 -2 12 -1L8 -.2L11.6 1.2Q12.4 2.6 10.8 2.6L7 1.8L9.2 4Q9.2 5.4 7.6 5L3.4 3.8L-1 3Z', skin, lw) + ln('M3 -1.6q2 1 1.6 3', lw * 0.5),
  vee: (skin, lw) => p('M-1 -3L3 -3.8L10.6 -9Q13 -9.4 12.2 -7.2L6.6 -1.8L13 -.4Q14.6 1 12.8 2L6.4 2.2Q6 4.2 3.4 4L-1 3Z', skin, lw) + p('M2.4 -.6Q5.4 -1 5.8 1Q5 3 2.6 2.6', skin, lw * 0.6),
  point: (skin, lw) => p('M-1 -3L3 -3.8L11.6 -3.2Q13.4 -2 11.6 -1L6.6 -.6Q8 2.8 5 3.8L-1 3Z', skin, lw) + ln('M4 -.4h3M3.6 1.6h3', lw * 0.55),
};
/** Arm from shoulder to a hand target, sleeve and all. */
export function arm(a, from, to, o = {}) {
  const { cloth = '#fff', skin = C.skin[0], hand = 'fist', bend = 1, lw = 1.6, held = '', bare = 0, bangles, len = 14.5, turnHand = 0, over = '' } = o;
  // of the two possible elbows take the one that hangs low and points away from the body
  const out1 = from[0] < 0 ? -1 : 1;
  const [mid] = [joint(from, to, len, len, 1), joint(from, to, len, len, -1)].sort((q, t) => t[0] * out1 + t[1] * 0.9 - (q[0] * out1 + q[1] * 0.9)).map((m, i, all) => (bend === 'in' ? all[1 - i] : m));
  const rot = (Math.atan2(to[1] - mid[1], to[0] - mid[0]) * 180) / Math.PI;
  const flip = o.flipHand ? [1.25, -1.25] : 1.25;
  const palm = at(to[0], to[1], flip, rot + turnHand, HAND[hand](skin, lw * 0.8));
  const cut = bare ? [from[0] + (mid[0] - from[0]) * 0.85, from[1] + (mid[1] - from[1]) * 0.85] : null;
  let sleeve = '';
  const seam = [-out1 * 2.4, 1.6];
  if (bare) sleeve += limb([from, mid, to], [4, 3.8, 2.8], skin, lw);
  sleeve += bare ? limb([from, cut], [6, 6], cloth, lw, '', seam) : limb([from, mid, to], [6, 5.6, 4.3], cloth, lw, ln(`M${P(mid[0] - 3, mid[1] - 3)}q3 1.4 3 5M${P(mid[0] - 5, mid[1])}q3 .4 4 3.6`, lw * 0.5, dark(cloth, 0.55)), seam);
  const back = [to[0] - Math.cos((rot * Math.PI) / 180) * 2.4, to[1] - Math.sin((rot * Math.PI) / 180) * 2.4];
  if (bangles) sleeve += at(back[0], back[1], 1, rot, bangles.map((b, i) => ln(`M${n(-i * 1.5)} -4v8`, 1.3, b)).join(''));
  return `${held}${palm}${sleeve}${over}`;
}
const folds = (list, col, w) => ln(list, w, dark(col, 0.55));
/** The same person in about a third of the bytes, for figures under 30 units tall. */
export function small(a, o) {
  a.lite = true;
  const out = person(a, o)
    .replace(/<path d="[^"]*" stroke="[^"]*" stroke-width="[^"]*"( stroke-dasharray="[^"]*")?\/>/g, (m) => (/stroke-dasharray/.test(m) ? m : ''))
    .replace(/<(ellipse|path)[^>]*opacity="[^"]*"[^>]*\/>/g, '')
    .replace(/<circle [^>]*r="\.6" fill="#fff"\/>|<path d="M4\.4 -3\.8q[^>]*\/>/g, '')
    .replace(/stroke-width="([^"]+)"/g, (_, w) => `stroke-width="${n(Math.max(0.5, Math.round(w * 2) / 2))}"`);
  a.lite = false;
  return coarse(out);
}
/**
 * A whole person. arms: { l: [x, y, hand, options], r: [...] } with hand targets in body units.
 * feet: two foot targets, or 'sit' for cross-legged, or null for a bust behind something.
 */
export function person(a, o = {}) {
  const { x = 0, y = 0, s = 0.5, flip, cls, skin = C.skin[0], cloth = '#f2ead6', legs = cloth, shoe = '#7a3b1c', vest, print, belly = 0, lean = 0, lady, kid, dupatta, apron, line = 1.7 } = o;
  const lw = line / s / 1.6;
  const sit = o.feet === 'sit';
  const feet = o.feet === undefined ? [[-7, 0], [7, 0]] : o.feet;
  const drop = sit ? 22 : 0;
  const hem = o.hem ?? (lady ? -13 : -21);
  const big = kid ? 1.22 : o.headScale ?? 1;
  const up = (yy) => yy + drop;
  let out = '';
  // cloth hanging behind
  if (dupatta && !kid) out += a.solid(`M-14 ${up(-72)}C-20 ${up(-60)} -21 ${up(-44)} -19 ${up(-30)}L-8 ${up(-32)}L8 ${up(-30)}L15 ${up(-34)}C20 ${up(-52)} 18 ${up(-62)} 14 ${up(-72)}Z`, dark(dupatta, 0.2), { w: lw });
  if (Array.isArray(feet)) {
    feet.forEach(([fx, fy], i) => {
      const hip = [i ? 6 : -6, -30];
      const knee = joint(hip, [fx, fy - 5], 14, 14, o.knees?.[i] ?? (i ? -0.25 : 0.25));
      const toe = o.toes?.[i] ?? (i ? 1 : -1);
      out += p(`M${P(fx - toe * 4, fy - 5.5)}L${P(fx + toe * 3.4, fy - 5)}Q${P(fx + toe * 9.6, fy - 3)} ${P(fx + toe * 10.4, fy - 1.4)}Q${P(fx + toe * 9.6, fy + 0.6)} ${P(fx + toe * 6, fy + 0.6)}H${n(fx - toe * 4.4)}Z`, shoe, lw * 0.9) + ln(`M${P(fx - toe, fy - 2.6)}l${n(toe * 5)} .6`, lw * 0.6, C.gold);
      out += limb([hip, knee, [fx, fy - 5]], [8.6, 8, 5], legs, lw, folds(`M${P(knee[0] - 4, knee[1] - 2)}q4 1.6 6 6M${P(fx - 4, fy - 9)}h8M${P(knee[0] + 2, knee[1] - 5)}q-1 6 1 10`, legs, lw * 0.5));
    });
  }
  if (sit) {
    out += a.solid('M-29 -6C-31 -15 -17 -20 0 -19C17 -20 31 -15 29 -6C27 2.4 12 2 1 -2C-10 2 -27 2.4 -29 -6Z', legs, { w: lw, inside: folds('M-25 -5Q-10 -12 4 -2M25 -6Q12 -13 -3 -4M-22 -11Q-12 -15 -4 -11M20 -12Q12 -15 6 -11', legs, lw * 0.55) });
    out += p('M9 -4Q17 -6.4 22 -2.4Q21 1.6 13 1Q8 0 9 -4Z', skin, lw * 0.8) + p('M-9 -4Q-17 -6.4 -22 -2.4Q-21 1.6 -13 1Q-8 0 -9 -4Z', skin, lw * 0.8);
  }
  const armOf = (side) => {
    const spec = o.arms?.[side];
    if (!spec) return '';
    const from = [side === 'l' ? -12.5 : 12.5, up(-57)];
    return g(arm(a, from, [spec[0], up(spec[1])], { cloth: o.sleeve ?? cloth, skin, hand: spec[2] ?? 'fist', lw, ...spec[3] }), cls ? { class: `${cls}${side}` } : undefined);
  };
  if (o.back) out += [...o.back].map(armOf).join('');
  // neck and kameez
  out += p(`M-4.4 ${up(-72)}h8.8v10h-8.8Z`, dark(skin, 0.3), lw * 0.8);
  const b = belly, h = sit ? -20 : up(hem), f = lady ? 3 : 0;
  const bodyD = `M-7.6 ${up(-65.4)}C-14 ${up(-64)} -17 ${up(-59)} -16 ${up(-50)}C${n(-14.4 - b * 5)} ${up(-42)} ${n(-14.6 - b * 7)} ${up(-34)} ${n(-17 - f - b * 2)} ${h}Q0 ${n(h + 4.6)} ${n(17 + f + b * 2)} ${h}C${n(14.6 + b * 7)} ${up(-34)} ${n(14.4 + b * 5)} ${up(-42)} 16 ${up(-50)}C17 ${up(-59)} 14 ${up(-64)} 7.6 ${up(-65.4)}Q0 ${up(-60)} -7.6 ${up(-65.4)}Z`;
  let inside = folds(`M-13 ${up(-51)}Q-8 ${up(-47)} -11 ${up(-40)}M13 ${up(-51)}Q9 ${up(-47)} 11 ${up(-41)}M-8 ${up(-36)}Q-11 ${up(-28)} -9 ${n(h + 4)}M7 ${up(-37)}Q11 ${up(-28)} 9 ${n(h + 4)}M1 ${up(-33)}Q-1 ${up(-26)} 1 ${n(h + 4)}`, cloth, lw * 0.55);
  if (print) inside = `<path d="${bodyD}" fill="${print}"/>` + inside;
  inside += ln(`M${n(-18 - f)} ${n(h - 2.2)}Q0 ${n(h + 2.4)} ${n(18 + f)} ${n(h - 2.2)}`, lw * 0.8, o.trim ?? (lady ? C.gold : dark(cloth, 0.3)), lady ? { 'stroke-dasharray': '2 1.4' } : undefined);
  if (!lady && !vest) inside += p(`M-2 ${up(-64)}h4v17l-2 1.6l-2 -1.6Z`, light(cloth, 0.3), lw * 0.45) + times(3, (i) => c(0, up(-59 + i * 4.6), 0.8, INK));
  if (o.pocket) inside += p(`M5 ${up(-53)}h6.4v6.6h-6.4Z`, light(cloth, 0.2), lw * 0.5) + ln(`M7 ${up(-55.4)}v3`, 1.1, C.blue);
  out += a.solid(bodyD, cloth, { w: lw, hi: light(cloth, 0.5), inside });
  if (!lady) out += p(`M-7 ${up(-66)}L0 ${up(-60)}L-4 ${up(-56.6)}L-9 ${up(-63)}ZM7 ${up(-66)}L0 ${up(-60)}L4 ${up(-56.6)}L9 ${up(-63)}Z`, light(cloth, 0.35), lw * 0.6);
  else out += ln(`M-6 ${up(-64)}Q0 ${up(-56)} 6 ${up(-64)}`, lw * 1.1, o.trim ?? C.gold);
  if (vest) {
    const side = (k) => `M${n(k * 7)} ${up(-65.4)}C${n(k * 13)} ${up(-64)} ${n(k * 13.6)} ${up(-60)} ${n(k * 12)} ${up(-53)}L${n(k * (16.4 + b * 5))} ${up(-32)}L${n(k * 3)} ${up(-29)}L${n(k * 1.2)} ${up(-46)}Z`;
    out += [-1, 1].map((k) => p(side(k), k < 0 ? vest : dark(vest, 0.22), lw) + ln(`M${n(k * 6)} ${up(-38)}h${n(k * 6)}M${n(k * 8)} ${up(-63)}L${n(k * 3.4)} ${up(-46)}L${n(k * 5)} ${up(-31)}`, lw * 0.6, light(vest, 0.4))).join('') + times(3, (i) => c(2.4, up(-44 + i * 4.8), 0.9, C.gold, 0.4));
  }
  if (apron) out += a.solid(`M-9 ${up(-52)}h18l3 ${n(h - up(-52) - 2)}h-24Z`, apron, { w: lw });
  if (o.sash) out += a.solid(`M-15 ${up(-60)}L-7 ${up(-65)}L15 ${up(-36)}L10 ${up(-30)}Z`, o.sash, { w: lw });
  if (o.ajrak) {
    // a printed shawl over one shoulder, ends hanging front and back
    const shawl = `M5 ${up(-66)}C12 ${up(-66)} 18 ${up(-62)} 18.6 ${up(-54)}L${n(19 + b * 5)} ${up(-22)}L${n(3 + b * 3)} ${up(-20)}C${n(5 + b * 2)} ${up(-36)} 4 ${up(-52)} 1 ${up(-62)}Z`;
    out += a.solid(shawl, '#1d3f9e', { w: lw, inside: `<path d="${shawl}" fill="${o.ajrak}"/>` + ln(`M${n(3 + b * 3)} ${up(-25)}L${n(19 + b * 5)} ${up(-27)}`, 2.2, '#f7f3e4', { 'stroke-dasharray': '2 1.6' }) + ln(`M${n(4 + b * 3)} ${up(-21)}v3M${n(8 + b * 3)} ${up(-21)}v3M${n(12 + b * 4)} ${up(-21)}v3`, 1) });
  }
  // sitting on a chair, seen from the front: knees towards us, shins straight down
  if (o.feet === 'chair') {
    const [kx, ky] = o.knee ?? [13, -24];
    for (const k of [-1, 1]) {
      const fx = k * (kx - 1), col = k < 0 ? legs : dark(legs, 0.12);
      out += p(`M${P(fx - k * 4, -5.5)}L${P(fx + k * 3.4, -5)}Q${P(fx + k * 9, -3)} ${P(fx + k * 9.6, -1.2)}Q${P(fx + k * 9, 0.6)} ${P(fx + k * 5, 0.6)}H${n(fx - k * 4.4)}Z`, shoe, lw * 0.9);
      out += limb([[k * (kx + 1), ky + 2], [k * kx, ky + 12], [fx, -5]], [8, 7, 6], col, lw, folds(`M${P(k * kx - 4, -14)}q4 2 8 0M${P(k * kx - 3, -9)}h7`, legs, lw * 0.5));
      out += a.solid(`M${P(k * 1.5, ky - 9)}C${P(k * 10, ky - 13)} ${P(k * (kx + 9), ky - 10)} ${P(k * (kx + 9), ky)}C${P(k * (kx + 9), ky + 8)} ${P(k * (kx - 8), ky + 8)} ${P(k * (kx - 10), ky + 4)}Z`, col, { w: lw, inside: folds(`M${P(k * 5, ky - 4)}q${n(k * 6)} -2 ${n(k * 11)} 2`, legs, lw * 0.5) });
    }
  }
  // the front drape of a dupatta, end over one shoulder
  const drape = dupatta && !kid ? a.solid(`M-15 ${up(-62)}C-10 ${up(-68)} -7 ${up(-66)} -5 ${up(-64)}C2 ${up(-54)} 10 ${up(-55)} 15 ${up(-63)}C18 ${up(-58)} 17 ${up(-54)} 13 ${up(-51)}C4 ${up(-46)} -4 ${up(-48)} -8 ${up(-54)}C-9 ${up(-44)} -12 ${up(-34)} -11 ${up(-24)}L-20 ${up(-26)}C-20 ${up(-40)} -19 ${up(-54)} -15 ${up(-62)}Z`, dupatta, { w: lw, hi: light(dupatta, 0.5), inside: ln(`M-13 ${up(-58)}C-15 ${up(-46)} -17 ${up(-36)} -16 ${up(-24)}M-6 ${up(-61)}C2 ${up(-50)} 9 ${up(-52)} 15 ${up(-58)}`, lw * 0.5, dark(dupatta, 0.5)) + ln(`M-21 ${up(-28.4)}L-10 ${up(-26.4)}`, 1.2, C.gold, { 'stroke-dasharray': '1.4 1' }) }) : '';
  const faceOf = (q) => at(q.nod?.[0] ?? 0, up(-80 + (q.nod?.[1] ?? 0)) + (big - 1) * -10, big, q.tilt ?? 0, head(a, { ...q, lw, cls: undefined }));
  const face = faceOf(o);
  // moods: other faces for a joke, in groups `${cls}h1`, `${cls}h2`...
  out += drape + (cls ? `<g class="${cls}h">${face}</g>${(o.moods ?? []).map((m, i) => `<g class="${cls}h${i + 1}">${faceOf({ ...o, ...m })}</g>`).join('')}` : face);
  out += ['l', 'r'].filter((k) => !o.back?.includes(k)).map(armOf).join('');
  return at(x, y, flip ? [-s, s] : s, lean, out, cls);
}

// ---------- looking down on a city ----------
/** A camera for bird's-eye pictures: world x right, y away, z up. */
export function camera({ dist, height, pitch, zoom, cx = 120, cy = 90 }) {
  const [co, si] = [Math.cos(pitch), Math.sin(pitch)];
  const see = ([x, y, z]) => {
    const [ry, rz] = [y + dist, z - height];
    const depth = Math.max(0.5, ry * co - rz * si);
    return [cx + (zoom * x) / depth, cy - (zoom * (ry * si + rz * co)) / depth];
  };
  see.size = ([x, y, z]) => zoom / ((y + dist) * co - (z - height) * si);
  return see;
}
/** A flat wall between two ground points: returns (u 0..1, z) => picture point. */
export const wall = (see, a, b) => (u, z) => see([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z]);

// ---------- things ----------
/** Truck-art cloud with curled edges. One drawing, stamped in any size. */
export function cloud(a, x, y, s, col = '#ffe3c0', edge = '#c0508a', lw = 1.5) {
  a.clouds ??= {};
  a.clouds[col] ??= a.stamp(coarse(a.solid('M-30 6C-38 6 -38 -4 -29 -5C-30 -14 -17 -17 -13 -10C-9 -21 9 -20 10 -9C17 -15 28 -10 25 -3C35 -4 37 6 28 6Z', col, { w: lw, sh: mix(col, edge, 0.35), dx: -1, dy: -3, inside: ln('M-25 1a4 4 0 1 1 5 3M-8 0a5.6 5.6 0 1 1 7 4M14 1a4.4 4.4 0 1 1 6 3', lw * 0.9, mix(col, edge, 0.5)) })));
  return a.clouds[col](x, y, s);
}
export const patang = (x, y, s, rot, one, two) =>
  at(x, y, s, rot, p('M0 -9L8 0L0 10L-8 0Z', one, 1.1) + p('M0 -9L8 0L0 0ZM0 10L-8 0H0Z', two) + ln('M0 -9V10M-8 0Q0 -5 8 0', 0.6) + p('M0 10l-3 5h6Z', two, 0.8));
export const bird = (x, y, s, col = INK) => p(`M${P(x - 4 * s, y - 1.6 * s)}q${n(2.6 * s)} ${n(-1.8 * s)} ${n(4 * s)} ${n(1.6 * s)}q${n(1.6 * s)} ${n(-3.4 * s)} ${n(4.4 * s)} ${n(-1.4 * s)}q${n(-3 * s)} ${n(0.2 * s)} ${n(-4.2 * s)} ${n(2.9 * s)}q${n(-1.4 * s)} ${n(-2.4 * s)} ${n(-4.2 * s)} ${n(-3.1 * s)}Z`, col);
export const pigeon = (a) => a.stamp(p('M-6 -1C-4 -6 1 -7 3 -5C4 -9 8 -9 8 -6L10 -5L8 -4C8 0 4 2 0 2L-8 3Z', '#aab4c8', 0.9) + p('M-6 -.6C-3 -4 1 -4 3 -2C1 1 -3 1 -8 2.6Z', '#6e7a96', 0.5) + p('M4 -5q2 1.6 4 .6l-.4 2q-2 1 -4 0Z', '#3f9a86') + c(6.6, -6.6, 0.6, INK) + ln('M0 2v2.4M2.4 1.6v2.6', 0.8, '#d2503c'));
/** Two-wheeler seen from the side, nose to the right, wheels on y 0. No maker's badge. */
export function motorbike(a, { tank = C.red, lw = 1.6, cls } = {}) {
  const wheel = a.stamp(c(0, 0, 11, '#26222a', lw) + c(0, 0, 8, '#d7dbe0', 0.7) + c(0, 0, 6.7, '#4a4350') + ln(times(5, (i) => { const t = (i * Math.PI) / 5; return `M${P(Math.cos(t) * 7, Math.sin(t) * 7)}L${P(-Math.cos(t) * 7, -Math.sin(t) * 7)}`; }), 0.6, '#e9edf2') + c(0, 0, 2.2, C.gold, 0.7));
  const w = (x) => (cls ? `<g transform="translate(${x} -11)"><g class="${cls}w">${wheel(0, 0)}</g></g>` : wheel(x, -11));
  return w(-23) + w(24) +
    ln('M24 -11L15 -38M17 -35l8 4', 2.6, '#c9d0d8') + ln('M22 -11L13.4 -37', 0.8) +
    p('M-34 -20C-31 -27 -18 -28 -12 -21L-13 -19C-20 -24 -28 -23 -32 -17Z', tank, lw * 0.8) + p('M13 -19C18 -27 31 -26 35 -17L32.6 -16C29 -22 20 -23 16 -16Z', tank, lw * 0.8) +
    p('M-9 -21L10 -22L9 -9L-7 -8Z', '#8d95a3', lw * 0.8) + ln('M-6 -18H8M-6 -15H8M-5 -12H8', 0.9, '#3d4250') + p('M-7 -9L-34 -8.4Q-38 -7 -34 -5L-6 -5.4Q3 -6 3 -11L-1 -11Q-2 -9 -7 -9Z', '#dfe5ea', lw * 0.7) + ln('M-32 -7.4H-10', 0.8, '#fff') +
    p('M-8 -25L-4 -27C0 -35 12 -36 16 -31L15 -24Q4 -21 -8 -25Z', tank, lw) + ln('M-1 -30Q6 -34 12 -31', 1.2, light(tank, 0.6)) + p('M2 -28l4 -2l4 2l-4 2Z', C.gold, 0.4) +
    p('M-31 -30Q-30 -33 -26 -32L-6 -30Q-3 -28 -6 -25L-28 -25Q-32 -26 -31 -30Z', '#2c2630', lw) + ln('M-27 -30L-8 -28.4', 0.8, '#77708a') +
    p('M17 -34C22 -37 27 -34 26 -30C25 -27 19 -27 17 -30Z', '#ffe9a0', lw * 0.8) + ln('M15 -37L7 -41M15 -37q4 -1 5 -5', 2, '#3a3440') + c(20.6, -43, 2.2, '#bfe8f2', 0.8);
}

// ---------- jokes ----------
/** All moving parts of a joke share one clock. stops: [milliseconds, css] and the last one is what stays on screen. */
export function motion(total, parts) {
  const pct = (ms) => `${Math.round((ms / total) * 1000) / 10}%`;
  const names = Object.keys(parts);
  const css = names.map((name) => {
    const { origin, ease = 'ease-in-out', stops } = parts[name];
    return `.${name}{animation:${name} ${total}ms ${ease} both${origin ? `;transform-origin:${origin[0]}px ${origin[1]}px` : ''}}@keyframes ${name}{${stops.map(([ms, rule]) => `${pct(ms)}{${rule}}`).join('')}}`;
  });
  return `${css.join('')}@media (prefers-reduced-motion:reduce){${names.map((q) => `.${q}`).join()}{animation-delay:-${total * 2}ms}}`;
}
/** Stops for something seen only from one moment to another, with an optional extra rule. */
export const during = (from, to = 9e9, total = 2600, rule = '') => [
  ...(from > 0 ? [[0, `opacity:0;${rule}`], [from - 6, `opacity:0;${rule}`]] : []), [Math.max(0, from), `opacity:1;${rule}`],
  ...(to < total ? [[to - 6, `opacity:1;${rule}`], [to, `opacity:0;${rule}`], [total, `opacity:0;${rule}`]] : [[total, `opacity:1;${rule}`]]),
];
/** Short way to write a CSS move: along x and y, turn, size. */
export const mv = (x = 0, y = 0, rot = 0, s = 1) => `transform:translate(${n(x)}px,${n(y)}px) rotate(${n(rot)}deg) scale(${Array.isArray(s) ? s.join() : s})`;
/** A question or exclamation mark drawn as a shape, because no fonts load in these files. */
export const ask = (x, y, s, col) => at(x, y, s, 0, ln('M-4 -8C-4 -15 7 -15 6 -7C5.4 -3 1 -3 1 2M1 7.6v.1', 6.6) + ln('M-4 -8C-4 -15 7 -15 6 -7C5.4 -3 1 -3 1 2M1 7.6v.1', 3.4, col));

// ---------- animals and hills ----------
/** A closed outline with little tufts, for fur, wool and bushes. */
export function tufts(pts, step = 5, out = 2, lean = 0.6) {
  // walk round a smooth curve, then push a hooked point out between every two stops
  const m = pts.length, fine = [];
  for (let i = 0; i < m; i++) {
    const [q0, q1, q2, q3] = [pts[(i + m - 1) % m], pts[i], pts[(i + 1) % m], pts[(i + 2) % m]];
    for (let k = 0; k < 12; k++) {
      const t = k / 12, t2 = t * t, t3 = t2 * t;
      fine.push([0, 1].map((d) => 0.5 * (2 * q1[d] + (q2[d] - q0[d]) * t + (2 * q0[d] - 5 * q1[d] + 4 * q2[d] - q3[d]) * t2 + (3 * q1[d] - q0[d] - 3 * q2[d] + q3[d]) * t3)));
    }
  }
  const stops = [fine[0]];
  for (const q of fine) if (Math.hypot(q[0] - stops.at(-1)[0], q[1] - stops.at(-1)[1]) >= step) stops.push(q);
  const area = pts.reduce((s, q, i) => s + q[0] * pts[(i + 1) % m][1] - pts[(i + 1) % m][0] * q[1], 0);
  const side = area > 0 ? 1 : -1;
  let d = `M${P(...stops[0])}`;
  stops.forEach((q, i) => {
    const t = stops[(i + 1) % stops.length];
    const [dx, dy] = [t[0] - q[0], t[1] - q[1]], len = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [(dy / len) * side * out, (-dx / len) * side * out];
    d += `Q${P(q[0] + dx * 0.3 + nx, q[1] + dy * 0.3 + ny)} ${P(q[0] + dx * lean + nx, q[1] + dy * lean + ny)}L${P(...t)}`;
  });
  return `${d}Z`;
}
/** Short brush strokes inside an ellipse, all combed one way. */
export function comb(a, x, y, rx, ry, count, len, down = 90) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const t = a.rand() * Math.PI * 2, q = Math.sqrt(a.rand());
    const px = x + Math.cos(t) * rx * q, py = y + Math.sin(t) * ry * q, w = ((down + (px - x) * -1.1) * Math.PI) / 180;
    d += `M${P(px, py)}q${P(Math.cos(w + 0.5) * len * 0.5, Math.sin(w + 0.5) * len * 0.5)} ${P(Math.cos(w) * len, Math.sin(w) * len)}`;
  }
  return d;
}
/** Tall hill pine with layered boughs. */
export const pine = (a, dark1 = '#1c6b4a', mid = '#2f9660', lit = '#79c86f') =>
  a.stamp(p('M-1.6 0V-8H1.6V0Z', '#7a4a2a', 0.9) + p('M0 -40C3 -34 6 -31 9 -29L5.4 -28.6C8 -24 11 -21 13 -19L7.4 -18.8C10 -13 13 -9.6 16 -7C8 -3.6 -8 -3.6 -16 -7C-13 -9.6 -10 -13 -7.4 -18.8L-13 -19C-11 -21 -8 -24 -5.4 -28.6L-9 -29C-6 -31 -3 -34 0 -40Z', mid, 1.3) + p('M0 -40C3 -34 6 -31 9 -29L5.4 -28.6C8 -24 11 -21 13 -19L7.4 -18.8C10 -13 13 -9.6 16 -7C11 -4.8 6 -4 1 -4.2C6 -14 4 -26 0 -40Z', dark1) + ln('M-1 -35q-2 4 -5 6M-2 -28q-3 6 -7 8M-3 -18q-3 6 -9 10M-6 -26l-1.6 1.6M-8 -14l-2 2.4', 1, lit));

// ---------- pots, plates and lamps ----------
/** Width of a turned pot at a height, from its list of [y, radius]. */
export const girth = (shape, y) => {
  const i = Math.max(1, shape.findIndex((q) => q[0] >= y)), [a, b] = [shape[i - 1], shape[i]];
  const t = (y - a[0]) / (b[0] - a[0] || 1), s = t * t * (3 - 2 * t);
  return a[1] + (b[1] - a[1]) * s;
};
/** Outline of a turned pot standing on 0,0. shape runs from the lip (most negative y) down to the foot. */
export const turned = (shape, step = 4) => {
  const top = shape[0][0], rows = [];
  for (let y = top; y < 0; y += step) rows.push([girth(shape, y), y]);
  rows.push([shape.at(-1)[1], 0]);
  const side = curve(rows), back = curve([...rows].reverse().map(([x, y]) => [-x, y]));
  return `${side}Q0 ${n(shape.at(-1)[1] * 0.22)} ${back.slice(1)}Q0 ${n(top - shape[0][1] * 0.24)} ${P(...rows[0])}Z`;
};
/** A painted line running round a pot. */
export const hoop = (shape, y, k = 0.2) => { const w = girth(shape, y); return `M${P(-w, y)}Q0 ${n(y + w * k * 2)} ${P(w, y)}`; };
