// More drawing helpers for the second set of Multan pictures: moves for the jokes, old brick, goods, birds and small animals.
import { Art, C, INK, at, c, dark, dots, e, g, light, ln, mix, n, p, r, times } from './kit-b.mjs';

export const TAU = Math.PI * 2;
export const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
/** The potters' colours, and the mango ones. */
export const K = { white: '#f8f9ef', shade: '#8fb0d8', cobalt: '#1f4fc4', deep: '#132f82', turq: '#19aac6', pale: '#8fdbe6', leaf: '#2ba386', mango: '#ffb21c', ripe: '#ff7d2e', sand: '#f2c98a', dust: '#e2a662' };

// ---------- jokes ----------
/** A picture whose joke can also be asked for its last frame, with #<place id>-still after the file name. */
export class Pic extends Art {
  svg(body, css = '') {
    if (!css) return super.svg(body);
    const end = 'animation-duration:1ms!important;animation-delay:0s!important';
    return super.svg(body, `${css}:target~g *{${end}}@media (prefers-reduced-motion:reduce){*{${end}}}`).replace('</style>', `</style><g id="${this.id}-still"/>`);
  }
}
/**
 * All moving parts of a joke on one clock. Each part: { o: [x, y] turning point, e: easing, k: [[ms, pose], ...] }.
 * A pose holds x, y, r (turn), s or sx, sy (size), o (seen), and keeps whatever it does not mention from the pose before.
 */
export function act(total, parts) {
  const pct = (ms) => `${Math.round((ms / total) * 1000) / 10}%`;
  const num = (v) => String(Math.round(v * 100) / 100).replace(/^(-?)0\./, '$1.');
  return Object.entries(parts).map(([name, part]) => {
    const keys = part.k.map(([ms, pose]) => [ms, 's' in pose ? { ...pose, sx: pose.s, sy: pose.s } : pose]);
    if (keys[0][0] > 0) keys.unshift([0, keys[0][1]]);
    if (keys.at(-1)[0] < total) keys.push([total, {}]);
    const used = (q) => keys.some(([, pose]) => q in pose);
    let now = { x: 0, y: 0, r: 0, sx: 1, sy: 1, o: 1 };
    const frames = keys.map(([ms, pose]) => {
      now = { ...now, ...pose };
      const move = [(used('x') || used('y')) && `translate(${num(now.x)}px,${num(now.y)}px)`, used('r') && `rotate(${num(now.r)}deg)`, (used('sx') || used('sy')) && `scale(${num(now.sx)},${num(now.sy)})`].filter(Boolean).join(' ');
      return `${pct(ms)}{${[move && `transform:${move}`, used('o') && `opacity:${num(now.o)}`, pose.e && `animation-timing-function:${pose.e}`].filter(Boolean).join(';')}}`;
    });
    return `.${name}{animation:${name} ${total}ms ${part.e ?? 'ease-in-out'} both${part.o ? `;transform-origin:${part.o[0]}px ${part.o[1]}px` : ''}}@keyframes ${name}{${frames.join('')}}`;
  }).join('');
}
export const show = (ms) => ({ k: [[0, { o: 0 }], [ms, { o: 0 }], [ms + 8, { o: 1 }]] });
export const hide = (ms) => ({ k: [[0, { o: 1 }], [ms, { o: 1 }], [ms + 8, { o: 0 }]] });
export const pop = (ms, o, turn = 0) => ({ o, k: [[0, { o: 0, s: 0.2, r: -turn }], [ms, { o: 0, s: 0.2, r: -turn }], [ms + 10, { o: 1 }], [ms + 130, { s: 1.25, r: turn }], [ms + 230, { s: 0.94 }], [ms + 310, { s: 1, r: 0 }]] });
export const m = (cls, inner) => `<g class="${cls}">${inner}</g>`;
export const FALL = 'cubic-bezier(.5,0,.9,.6)', JUMP = 'cubic-bezier(.1,.6,.4,1)';

/** Comic burst with uneven points. */
export const burst = (x, y, R, r1, count, col, w = 1.6, turn = 0) => p(`M${list(count * 2, (i) => { const t = turn + (i * Math.PI) / count, q = i % 2 ? r1 : R * (i % 4 ? 0.86 : 1.06); return `${n(x + Math.cos(t) * q)} ${n(y + Math.sin(t) * q)}`; }).join('L')}Z`, col, w);
export const drop = (x, y, s, rot = 0, col = '#8fe4f2', w = 1) => at(x, y, s, rot, p('M0 -6C3 -1 4 1 4 3.4A4 4 0 0 1 -4 3.4C-4 1 -3 -1 0 -6Z', col, w) + ln('M-1.8 3q0 1.8 1.6 2', 0.9, '#fff'));
export const heart = (x, y, s, rot = 0, col = C.pink, w = 1.4) => at(x, y, s, rot, p('M0 7C-9 1 -10 -6 -5 -7.6C-2 -8.4 0 -6 0 -4C0 -6 2 -8.4 5 -7.6C10 -6 9 1 0 7Z', col, w) + ln('M-6 -3q-.4 -2.4 1.8 -2.8', 1.2, '#fff'));

// ---------- old towns ----------
/** Courses of single bricks, each its own colour, with a lit top edge. */
export function bricks(a, w, h, cols, mortar, o) {
  const across = 4, rows = 6, W = w * across, H = h * rows, by = cols.map(() => '');
  let lit = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < across; i++) {
    const x = i * w + (j % 2) * w * 0.5, k = Math.floor(a.rand() * cols.length), one = (q) => `M${n(q + 0.4)} ${n(j * h + 0.4)}h${n(w - 0.8)}v${n(h - 0.8)}h${n(0.8 - w)}Z`;
    by[k] += one(x) + (x + w > W ? one(x - W) : '');
    if (a.rand() > 0.45) lit += `M${n(x + 1.2)} ${n(j * h + 1)}h${n(w * a.between(0.3, 0.6))}`;
  }
  return a.pattern(W, H, r(0, 0, W, H, mortar) + by.map((d, k) => d && p(d, cols[k])).join('') + ln(lit, 0.5, light(cols[0], 0.6)), o);
}
/** Pointed arch opening. */
export const arch = (x0, x1, base, spring, apex) => {
  const mid = (x0 + x1) / 2, h = spring - apex, q = (x1 - x0) / 2;
  return `M${n(x0)} ${n(base)}V${n(spring)}C${n(x0)} ${n(spring - h * 0.6)} ${n(mid - q * 0.42)} ${n(apex + h * 0.16)} ${n(mid)} ${n(apex)}C${n(mid + q * 0.42)} ${n(apex + h * 0.16)} ${n(x1)} ${n(spring - h * 0.6)} ${n(x1)} ${n(spring)}V${n(base)}Z`;
};
/** Points on a hanging wire. */
export const sag = ([x0, y0], [x1, y1], deep, t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * deep * t * (1 - t)];
export const wire = (from, to, deep, w = 0.7, col = INK) => ln(`M${n(from[0])} ${n(from[1])}Q${n((from[0] + to[0]) / 2)} ${n((from[1] + to[1]) / 2 + deep * 2)} ${n(to[0])} ${n(to[1])}`, w, col);
export const bulbs = (from, to, deep, count, cols = ['#ffd84a', '#ff7a5c', '#6fe0a0', '#7ac8ff', '#ff8fd0'], size = 3.4) => {
  const q = list(count, (i) => { const [x, y] = sag(from, to, deep, (i + 0.5) / count); return [x, y + size * 0.7]; });
  const of = (k) => q.filter((_, i) => i % cols.length === k);
  return wire(from, to, deep) + cols.map((col, k) => of(k).length ? ln(of(k).map(([x, y]) => `M${n(x)} ${n(y)}h0`).join(''), size * 2.6, col, { opacity: 0.32 }) : '').join('') + dots(q, size + 1.3, INK) + cols.map((col, k) => of(k).length ? dots(of(k), size, col) : '').join('') + dots(q.map(([x, y]) => [x - size * 0.2, y - size * 0.2]), size * 0.34, '#fff') + dots(q.map(([x, y]) => [x, y - size * 0.75]), size * 0.42, INK);
};
export const bunting = (from, to, deep, count, cols, size = 7) => wire(from, to, deep) + cols.map((col, k) => p(times(count, (i) => { if (i % cols.length !== k) return ''; const [x, y] = sag(from, to, deep, (i + 0.5) / count); return `M${n(x - size * 0.42)} ${n(y - 0.2)}h${n(size * 0.84)}l${n(-size * 0.42)} ${n(size)}Z`; }), col, 0.8)).join('');

/** Blue-pottery tiles, 20 units each. */
export const TILES = {
  star: () => r(0, 0, 20, 20, K.white) + p('M10 1C13 6 14 7 19 10C14 13 13 14 10 19C7 14 6 13 1 10C6 7 7 6 10 1Z', K.cobalt, 0.7) + p('M10 5L15 10L10 15L5 10Z', K.turq, 0.5) + c(10, 10, 1.8, K.white) + p('M0 0H5Q4 4 0 5ZM20 0H15Q16 4 20 5ZM0 20H5Q4 16 0 15ZM20 20H15Q16 16 20 15Z', K.turq, 0.5) + ln('M0 0H20V20H0Z', 0.9, K.deep),
  flower: () => r(0, 0, 20, 20, K.turq) + p(times(6, (i) => { const t = (i * TAU) / 6, [q, w] = [Math.cos(t), Math.sin(t)]; return `M10 10C${n(10 + q * 4 - w * 4)} ${n(10 + w * 4 + q * 4)} ${n(10 + q * 9 - w * 3)} ${n(10 + w * 9 + q * 3)} ${n(10 + q * 8)} ${n(10 + w * 8)}C${n(10 + q * 9 + w * 3)} ${n(10 + w * 9 - q * 3)} ${n(10 + q * 4 + w * 4)} ${n(10 + w * 4 - q * 4)} 10 10Z`; }), K.white, 0.6) + c(10, 10, 2.4, K.cobalt, 0.5) + ln('M0 0H20V20H0Z', 1.3, K.deep) + p('M0 0h3.4L0 3.4ZM20 0h-3.4L20 3.4ZM0 20h3.4L0 16.6ZM20 20h-3.4L20 16.6Z', K.deep),
};
export const tiles = (a, kind, size, o = {}) => a.pattern(20, 20, TILES[kind](), { patternTransform: `translate(${n(o.x ?? 0)} ${n(o.y ?? 0)})scale(${n((size / 20) * 100) / 100})` });

// ---------- goods ----------
/** A mango with its shoulder, blush and leaf, hanging from 0,0, about 14 tall. */
export const mango = (a, one = K.mango, two = K.ripe, leaf = true) => a.stamp((leaf ? p('M.4 0C5 -5 11 -5 14 -2C9 1 5 2 .4 0Z', '#2f9a4a', 1) + ln('M2 -.6q5 -2.4 9 -1.4', 0.6, '#a8e07a') : '') + p('M0 0C5 -1 8.4 3 8 8C7.4 14 2 17 -2.4 15.4C-7.4 13.6 -8.4 8 -6.4 4C-5 1 -2.6 .4 0 0Z', one, 1.5) + p('M2 .4C7 1 8.4 5 7.6 9C7 13 3 16.4 -1 15.6C4 12 5 6 2 .4Z', two) + ln('M-4.6 5q-1.4 3 0 6', 1.7, '#fff2b0') + ln('M0 0v-3', 1.3, '#6b4a24'));
/** Jute sack standing on 0,0, about 34 wide and 40 tall, sewn shut at the top. */
export const sack = (a, col = '#d9a55c', mark = C.red, lw = 2) => {
  const d = 'M-15 0C-19 -8 -18 -26 -13 -33C-14 -38 -11 -41 -8 -37C-3 -40 3 -40 8 -37C11 -41 14 -38 13 -33C18 -26 19 -8 15 0C8 2.4 -8 2.4 -15 0Z';
  return a.stamp(a.solid(d, col, { w: lw, sh: mix(col, '#6b2f2a', 0.42), hi: light(col, 0.5), dx: -3, dy: -1, inside: ln('M-16 -24Q0 -20 17 -25M-17 -14Q0 -10 17 -15M-9 -36Q-12 -18 -8 1M3 -38Q6 -18 3 1M11 -34Q13 -16 9 1', 0.5, mix(col, '#6b2f2a', 0.35)) + e(-1, -17, 7.4, 7, null, 1.6, mark) + p('M-1 -22l1.6 3.4l3.6 .4l-2.6 2.6l.8 3.6l-3.4 -1.8l-3.4 1.8l.8 -3.6l-2.6 -2.6l3.6 -.4Z', mark) + ln('M-14 -6q3 -1 5 1M9 -8q3 0 5 -2', 1, mix(col, '#6b2f2a', 0.5)) }) + ln('M-11 -34Q0 -37.4 11 -34', 1, '#fff0c8', { 'stroke-dasharray': '1.6 1.6' }));
};
/** Wooden cart wheel, centre 0,0. */
export const wheel = (a, R, spokes, rim = C.red, hub = C.gold, lw = 1.8) => a.stamp(c(0, 0, R, null, R * 0.2 + lw * 1.6) + c(0, 0, R, null, R * 0.2, rim) + c(0, 0, R + R * 0.06, null, 0.7, light(rim, 0.6), { 'stroke-dasharray': '3 2.4' }) +
  ln(times(spokes, (i) => { const t = (i * TAU) / spokes; return `M0 0L${n(Math.cos(t) * R * 0.9)} ${n(Math.sin(t) * R * 0.9)}`; }), lw * 1.9) + ln(times(spokes, (i) => { const t = (i * TAU) / spokes; return `M0 0L${n(Math.cos(t) * R * 0.88)} ${n(Math.sin(t) * R * 0.88)}`; }), lw, hub) + c(0, 0, R * 0.24, rim, lw * 0.9) + c(0, 0, R * 0.1, '#fff3da', lw * 0.5));

// ---------- small animals ----------
/** House sparrow looking right, feet on 0,0, 9 tall. */
export const sparrow = (a, col = '#a8703c') => a.stamp(ln('M-1 -1.6V0M1.4 -1.6V0', 0.7) + p('M-5 -3L-9.4 -4.6L-8.6 -2.6Z', dark(col, 0.4), 0.8) + p('M-6 -3.4C-5 -7 -1 -7.4 1 -7.4C2 -10.4 7 -10 6.6 -6.4C6 -2 2 -1 -1 -1C-3.6 -1 -5.6 -1.6 -6 -3.4Z', col, 1.1) + p('M-1 -1C2 -1 6 -2 6.6 -6.4C4 -5 1 -3.6 -1 -1Z', '#fbe9cc') + p('M-5.6 -3.6C-3.6 -6.4 0 -6.4 1 -5C0 -2.6 -3 -2 -5.6 -3.6Z', dark(col, 0.35), 0.5) + p('M6.4 -7.6l2.6 .8l-2.4 .9Z', '#ffb52e', 0.5) + c(4.2, -7.6, 0.7, INK) + ln('M2 -9.6q2 -1 4 .4', 0.8, '#6b3a24'));
/** Crow looking right, feet on 0,0, 13 tall. */
export const crow = (a) => a.stamp(ln('M-1 -2V0h2M3 -2V0h2', 0.8, '#5a5566') + p('M-12 -1.6L-5 -6C-3 -9 0 -9.6 2.6 -10C3 -14 9.4 -14.4 9.8 -10.4L14.6 -9L9.6 -8C9 -3.6 5 -1.6 1 -1.6L-6 -2.4Z', '#3a3850', 1.1) + p('M-10 -2C-6 -7 0 -8 3 -5.6C1 -2.6 -5 -2.4 -10 -2Z', '#24233a', 0.5) + p('M2.6 -10Q5 -8 8.8 -8Q7 -4 3.6 -3.4Q5 -7 2.6 -10Z', '#77758f') + c(7, -10.8, 1, '#fff') + c(7.3, -10.8, 0.6, INK));
/** Cat asleep in a ring, 24 wide, belly on 0,0. */
export const cat = (a, col = '#f0953a', stripe = '#a8501a') => a.stamp(p('M-13 -5C-13 -13 -4 -15 3 -14C12 -13 14 -6 12 -1C6 1.4 -8 1.6 -12 0Q-13.4 -2 -13 -5Z', col, 1.7) + ln('M2 -13.6q-2 3 -1 5M7 -12.4q-2 3 -1 5M11 -9q-2.4 1.4 -2.6 4', 1.4, stripe) + p('M12 -2C6 -5 -2 -3 -7 -4L-7 1C0 2 8 2 12 0Z', light(col, 0.4), 1.2) + p('M-15 -4L-15.4 -11.4L-11.6 -9Q-8.6 -10 -5.8 -9L-2.6 -11.6L-2.4 -4.6Q-3 1 -8.6 1Q-14.4 1 -15 -4Z', col, 1.6) + ln('M-12.4 -4q1.4 1.4 2.8 0M-7.8 -4q1.4 1.4 2.8 0', 1) + p('M-9.4 -2.6h1.6l-.8 1Z', '#e8505a') + ln('M-8.6 -1.6q-1 1.2 -2 .4M-8.6 -1.6q1 1.2 2 .4M-13 -2l-4 -.8M-4.4 -2l4 -.8', 0.6));
/** Milking goat looking right, hooves on 0,0, 25 tall. */
export const goat = (a, col = '#fff6e6', patch = '#8a4a22') => a.stamp(ln('M-9 -9V-1M-5 -8V0M6 -8V-1M10 -9V0', 3.8) + ln('M-9 -9V-2M-5 -8V-1M6 -8V-2M10 -9V-1', 2, col) + ln('M-9 -1v.6M-5 0v.6M6 -1v.6M10 0v.6', 2.4, '#4a3030') + p('M-12.4 -14q-4 -1 -4.6 -5q4 -1 6 2Z', patch, 1.1) + a.solid('M-13 -9C-14 -17 -7 -18 1 -17.4C6 -17 9 -20 11 -22C16 -22 17 -17 15.4 -13C15 -8 13 -6.6 8 -6.4C0 -5 -8 -5 -13 -9Z', col, { w: 1.6, inside: p('M-6 -19q8 2 6 11q-7 1 -10 -2q-1 -6 4 -9Z', patch) }) + p('M11 -23C13 -26 18 -26 20 -23L25 -19Q25.4 -16.4 22 -16.4L16 -17C13 -17.6 11 -20 11 -23Z', col, 1.5) + p('M13 -23.6l-5 1.6l5 1.6Z', patch, 0.9) + ln('M14 -25q-1 -5 -5 -5.4M17 -25.6q0 -4 -3 -6', 1.8, '#8a6a4a') + c(18, -21.8, 1, INK) + ln('M22 -17.6l-2.6 -.2M20 -16.4l.4 4', 0.9) + ln('M11 -17q2 2.4 4.6 1.4', 1.4, C.red) + c(13, -14.4, 1.2, C.gold, 0.6));
/** Fat pigeon, feet on 0,0, 11 tall, looking right. */
export const dove = (a, col = '#aab4c8') => a.stamp(ln('M-1 -2V0M2 -2V0', 0.8, '#d2503c') + p('M-9 -1.4C-6 -7 -1 -7.6 1.4 -8C1.8 -12 7.4 -12 7.6 -8.4L9.8 -7.4L7.6 -6.6C7.6 -2.4 4 -1 0 -1.2Z', col, 1) + p('M-7.6 -2C-4 -5.6 0 -5.6 1.8 -4C1 -1.8 -3 -1.4 -7.6 -2Z', dark(col, 0.35), 0.5) + p('M1.4 -8Q4 -6 7.6 -7Q7 -4 4.4 -3Q4.4 -6 1.4 -8Z', '#3f9a86') + c(5.4, -8.9, 0.7, INK));
/** A swag of marigolds between two points. */
export const swag = (from, to, deep, count, size = 4.2, one = C.gold, two = '#ff8a1f') => { const q = list(count, (i) => sag(from, to, deep, i / (count - 1))); return dots(q, size + 1.3, INK) + dots(q.filter((_, i) => i % 2 === 0), size, one) + dots(q.filter((_, i) => i % 2), size, two) + dots(q.map(([x, y]) => [x - size * 0.16, y - size * 0.18]), size * 0.42, '#ffe58a'); };
/** Straight tassels, tiles or fringe along a line. */
export const fringe = (x0, x1, y, step, len, col, w = 1) => ln(times(Math.floor((x1 - x0) / step) + 1, (i) => `M${n(x0 + i * step)} ${n(y)}v${n(len)}`), w, col);
