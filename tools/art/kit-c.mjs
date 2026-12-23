// More drawing helpers for the second set of Karachi paintings: animals, goods, clothes and the moves of the jokes.
import { C, INK, SKIN, at, c, dark, dots, e, g, l, limb, lite, p, r, range } from './kit-a.mjs';

// ---------- jokes ----------
/** Moves every joke can use. Give the start time with `on`, `off`, `pop` or `move`. */
export const MOVES = `.on{animation:on 1ms both}@keyframes on{from{opacity:0}}
  .off{animation:off 1ms both}@keyframes off{to{opacity:0}}
  .pop{transform-box:fill-box;transform-origin:center;animation:pop .32s cubic-bezier(.3,1.8,.5,1) both}@keyframes pop{0%{transform:scale(0);opacity:0}1%{opacity:1}}`;
export const move = (cls, t, ...kids) => g(`class="${cls}"${t ? ` style="animation-delay:${t}s"` : ''}`, kids);
export const on = (t, ...kids) => move('on', t, kids);
export const off = (t, ...kids) => move('off', t, kids);
export const pop = (t, ...kids) => move('pop', t, kids);
/** Seen only between two moments. */
export const between = (a, b, ...kids) => on(a, off(b, kids));

// ---------- clothes ----------
/** Upper body from the front: the neck is at x, y, the shoulders w wide, h long. `inner` is cut to the cloth, drawn around 0, 0. */
export function torso(s, { x, y, w = 46, h = 60, flare = 1.15, fill = C.cream, shade = dark(fill.startsWith('#') ? fill : C.cobD, 0.3), light = -1, inner = '', ink = 2.6 }) {
  const a = w / 2, b = a * flare;
  return at(x, y, 1, 0, s.form(`M${-a * 0.4},0 C${-a * 0.7},2 ${-a * 0.96},4 ${-a},${h * 0.2} L${-b},${h} H${b} L${a},${h * 0.2} C${a * 0.96},4 ${a * 0.7},2 ${a * 0.4},0Z`, fill,
    [p(`M${-light * a * 0.42},-2 C${-light * a * 0.8},${h * 0.3} ${-light * a * 0.5},${h * 0.7} ${-light * a * 0.62},${h + 2} H${-light * b * 1.2} V-2Z`, shade, 0, INK, 'opacity=".6"'), inner], ink));
}
export const neck = (x, y, w, h, skin = SKIN.tan) => p(`M${x - w / 2},${y} h${w} l${w * 0.12},${h} q${-w * 0.62},${h * 0.5} ${-w * 1.24},0Z`, skin[1], 1.6) + p(`M${x - w / 2 + 1},${y + h * 0.5} q${w * 0.4},${h * 0.4} ${w - 2},0 l${w * 0.08},${h * 0.5} q${-w * 0.6},${h * 0.34} ${-w * 1.1},0Z`, skin[0]);

// ---------- town ----------
/** A block of flats: wall, shaded side, windows (some lit), balconies, water tank on the roof. */
export function flats(x, y, w, h, wall, { ink = '#7a4a5a', lw = 0.8, lit = '#ffe08a', shut = dark(wall, 0.45), stepX = 8, stepY = 12, rand = Math.random, balcony = false, side = 0.3 } = {}) {
  let a = '', b = '', sill = '', rail = '';
  const n = Math.max(1, Math.floor((w - 2) / stepX)), m = Math.floor((h - 4) / stepY), gap = (w - n * stepX) / 2;
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const q = `M${x + gap + i * stepX + stepX * 0.22},${y + 4 + j * stepY} h${stepX * 0.56} v${stepY * 0.52} h${-stepX * 0.56}Z`;
    if (rand() > 0.5) a += q; else b += q;
    sill += `M${x + gap + i * stepX + stepX * 0.12},${y + 4.6 + j * stepY + stepY * 0.52} h${stepX * 0.76}`;
    if (balcony && (i + j) % 2) rail += `M${x + gap + i * stepX},${y + 4 + j * stepY + stepY * 0.3} h${stepX} M${x + gap + i * stepX + 1},${y + 4 + j * stepY + stepY * 0.3} v${stepY * 0.3} m${stepX / 3},0 v${-stepY * 0.3} m${stepX / 3},0 v${stepY * 0.3}`;
  }
  return r(x, y, w, h, wall, lw, 0, ink) + (side ? r(x + w * (1 - side), y, w * side, h, dark(wall, 0.18)) : '') + p(a, lit, lw * 0.6, ink) + p(b, shut, lw * 0.6, ink) + l(sill, lite(wall, 0.45), 1) + (rail ? l(rail, ink, 0.6) : '') + r(x - 1, y - 1.4, w + 2, 2.4, lite(wall, 0.35), lw * 0.8, 0, ink);
}
/** Palm tree, foot at 0, 0, about 60 tall. */
export function palm(s, h = 60, lean = 6) {
  const leaf = s.sym('palmleaf', () => p('M0,0 C6,-9 18,-10 26,-1 L23,-1.6 L23,2 L19,-1.4 L18,3 L14.6,-1.4 L13,3 L10,-1.6 L8,2 L6,-1.4Z', '#2f9a50', 0.9) + l('M1,-.6 C7,-7 17,-7.6 24,-1.6', '#8fdc7a', 0.8));
  return p(`M-3,0 C-2,${-h * 0.4} ${lean - 4},${-h * 0.7} ${lean - 1.6},${-h} h3.4 C${lean + 1},${-h * 0.6} 3,${-h * 0.4} 3.4,0Z`, '#a8683a', 1.2) + l(range(9, (i) => { const t = (i + 1) / 10; return `M${-2.4 + lean * t * t},${-h * t} q2.4,1.6 4.6,-.4`; }), '#5b2c14', 0.8) +
    [[-150, 1], [-20, 1], [-190, 0.9], [15, 0.9], [-70, 0.85], [-110, 0.9]].map(([a, k]) => s.put(leaf, lean, -h, k, a)).join('') + dots([[lean - 2, -h + 2], [lean + 2, -h + 2.4], [lean, -h + 4]], 3.4, '#c8730f', 0.7);
}
export const puff = (s, x, y, k, col = '#fff', line = '#bfe6f0', edge = '#7fb8cc', w = 0.8) => s.put(s.sym(`puff${line}${edge}`, () => p('M0,0 C-7,0 -8,-8 -1,-8.6 C-1,-15 9,-17 12,-11 C17,-17 27,-14 26,-7 C33,-8 35,0 28,.4Z', 'inherit', w, edge) + l('M2,-3 C-1,-6 4,-9 6,-5.6 M13,-3 C9,-8 16,-12 18,-7 M23,-2.4 C20,-6 26,-7.6 27,-4', line, 1.2)), x, y, k, 0, `fill="${col}"`);

// ---------- animals ----------
/** A fat pigeon looking right, feet at 0, 0, 14 tall. */
export const pigeon = (s, col = '#9fb0cc') => s.sym(`pig${col}`, () => l('M-1,-2 V0 M2,-2 V0 M-2.4,0 h2.6 M.8,0 h2.6', '#d2503c', 0.9) + p('M-11,-2 L-6,-7 C-3,-10 1,-9.6 3,-11 C3,-15 9,-15.6 9.6,-11.6 L12.4,-10.6 L9.6,-9.6 C9.6,-4 5,-1.4 0,-1.6 C-4,-1.6 -7,-2 -11,-2Z', col, 1.1) + p('M3,-11 C5,-9 8,-9 9.6,-10 C9.4,-7 8,-5 6,-4 C6,-7 4,-8 2.4,-9.6Z', '#3f9a86') + p('M-9.6,-2.6 C-6,-8 0,-8.6 2.4,-6 C2,-3 -4,-2.4 -9.6,-2.6Z', dark(col, 0.3), 0.7) + l('M-6,-4 q4,-2 7,-1.4 M-4,-3 h4', lite(col, 0.5), 0.6) + c(7.2, -12, 1.1, '#ff9a3c', 0.4) + c(7.3, -12, 0.5, INK) + p('M9.6,-11.9 l2.8,1.3 l-2.8,.8Z', '#e8a0a0', 0.4));
/** Parrot looking right on a perch, claws at 0, 0, 15 tall. */
export const parrot = (s, col = '#35b04a', ring = '#e5408b') => s.sym(`par${col}`, () => p('M-3,-2 L-9,9 L-5.6,8 L-4,10.4 L1,-1Z', dark(col, 0.25), 0.8) + p('M-4,0 C-6,-6 -4,-12 1,-14.6 C5,-16.4 8.6,-13.6 8,-10 C7.6,-8 6.6,-8 6,-7 C6,-2 2,1.4 -4,0Z', col, 1.1) + p('M-4.6,-1 C-5.6,-6 -3,-9 -.6,-9 C1.4,-6 0,-2 -4.6,-1Z', dark(col, 0.28), 0.6) + l('M-3.6,-3 q2,-.6 3,-2.4 M-3.8,-5 q1.6,-.4 2.6,-2', lite(col, 0.5), 0.6) + p('M7.4,-13 C10.4,-12.6 10.8,-10 9,-8 C8.6,-9.4 7.6,-9.8 6.6,-9.6Z', '#e4382b', 0.8) + l('M-1,-9.4 Q2.6,-7.4 6.4,-8', ring, 1.3) + c(4.6, -12, 1.4, '#fff', 0.5) + c(4.9, -12, 0.7, INK) + l('M-1,0 v1.6 M1.4,-.4 v1.8', '#7a5a3a', 1));
/** A cat sitting up, looking left, 24 tall, its base at 0, 0. `eyes`: open, happy or wide. */
export function catUp(s, { col = '#8d8aa0', stripe = '#5b5670', belly = '#fff3da', eyes = 'open', mouth = '', cheeks = 0 } = {}) {
  const look = { open: c(-5.4, -17, 1.7, '#ffe27a', 0.6) + c(-0.2, -17, 1.7, '#ffe27a', 0.6) + e(-5.8, -17, 0.6, 1.3, INK) + e(-0.6, -17, 0.6, 1.3, INK), wide: c(-5.4, -17.2, 2.3, '#fffaf0', 0.7) + c(-0.1, -17.2, 2.3, '#fffaf0', 0.7) + c(-5.8, -17.2, 0.9, INK) + c(-0.5, -17.2, 0.9, INK), happy: l('M-7,-16.4 q1.6,-2.4 3.2,0 M-1.8,-16.4 q1.6,-2.4 3.2,0', INK, 1) }[eyes];
  return l('M6,-2 C14,0 15,-8 11,-12', INK, 5) + l('M6,-2 C14,0 15,-8 11,-12', col, 2.8) + l('M12.4,-9.6 l1.8,-.6 M13,-6 l2,.2', stripe, 1) +
    s.form('M-8,0 C-9,-4 -7,-6 -6.4,-10 C-6,-13 4,-13 5,-9 C8,-6 9.6,-2 8,0Z', col, [p('M-7,1 C-8,-4 -6,-9 -3,-11 C0,-8 -1,-3 -1,1Z', belly), l('M4,-9 q2,2 4,2 M5.4,-5.6 q2,1 4,.6', stripe, 1.2)], 1.6) + l('M-5,-.6 v-3 M-1.6,-.6 v-3', INK, 0.7) +
    p(`M-10,-20.6 L-9.4,-25.6 L-5.6,-22.6 Q-2.8,-23.2 0,-22.6 L3.8,-25.6 L4.6,-20 C${6 + cheeks},-13 1,-10.6 -2.8,-10.6 C-7,-10.6 ${-11.6 - cheeks},-13 -10,-20.6Z`, col, 1.6) + p('M-8.8,-23.6 l2,1.6 l-2,1.6Z M3.2,-23.6 l-2,1.6 l2.2,1.6Z', '#f7b7a6') + l('M-3.8,-22 v2.4 M-2,-22.2 v2.6', stripe, 1) + p('M-6,-14 q3.2,-2 6.4,0 q0,3 -3.2,3 q-3.2,0 -3.2,-3Z', belly) + look + p('M-3.6,-14.6 h1.6 l-.8,1.1Z', '#d8505a') + (mouth || l('M-2.8,-13.4 q-1,1.2 -2,.4 M-2.8,-13.4 q1,1.2 2,.4', INK, 0.6)) + l('M-8.6,-13.6 l-4,-.8 M-8.4,-12.6 l-3.8,.8 M3,-13.6 l4,-.8 M2.8,-12.6 l3.8,.8', INK, 0.45);
}
/** A goat looking right, feet at 0, 0, 26 tall. */
export const goat = (s, { col = '#f6e6cc', patch = '#a5632a', bell = C.gold } = {}) => l('M-9,-9 v9 M-5,-9 v9 M5,-9 v9 M9,-9 v9', INK, 4) + l('M-9,-9 v8.6 M-5,-9 v8.6 M5,-9 v8.6 M9,-9 v8.6', col, 2.2) + p('M-12.6,-15 q-4,-2 -4,-6 q4,0 5.6,3Z', col, 1.1) +
  s.form('M-13,-8 C-14.6,-18 -6,-19 2,-18.6 C10,-19 14.6,-16 13.6,-8 Q0,-4.6 -13,-8Z', col, [p('M-4,-20 q7,2 6,11 q-6,2 -9,0 q-2,-7 3,-11Z M8,-19 q6,2 7,8 l-6,1Z', patch), p('M-14,-9 Q0,-7 14,-9 V-4 H-14Z', dark(col, 0.3), 0, INK, 'opacity=".6"')], 1.6) +
  p('M8.6,-15 C10,-22 12,-25 14,-27 C18,-27 23,-24 25,-20 Q24.6,-17 21,-17.6 C17,-17.4 16,-15 13.6,-10Z', col, 1.6) + p('M14,-26.6 q-5,-1 -8,3 q4,1.6 7.4,.2Z', patch, 1) + l('M15.6,-27 q-1,-5 -5,-6 M18,-26.4 q1,-5 -2,-7', INK, 3) + l('M15.6,-27 q-1,-5 -5,-6 M18,-26.4 q1,-5 -2,-7', '#8a6a5a', 1.5) + p('M16,-22.4 q2.6,-2 4.6,0 q-2,1.8 -4.6,0Z', '#ffe27a', 0.5) + r(17.8, -22.8, 1.2, 0.9, INK) + l('M24,-19.4 l-1.6,.2 M21,-17.6 q-1,3 -.4,5 M22.6,-17.6 q0,2 .8,3', INK, 0.8) + l('M10.4,-14 q3,2.6 5.4,.4', C.ver, 1.8) + c(13.4, -11.6, 1.7, bell, 0.7);
/** Red crab seen from the front, 24 wide, sitting at 0, 0. */
export const crab = ({ up = 1, eyes = 0.4, mouth = 'M-1.8,-3.8 q1.8,1.4 3.6,0' } = {}) => l('M-6,-3 l-4,3 M-5,-1.4 l-2.4,2.6 M6,-3 l4,3 M5,-1.4 l2.4,2.6 M-7,-5.4 l-4,.6 M7,-5.4 l4,.6', INK, 1.6) + l(`M-5,-8 L-8.6,${-10 - up * 3} M5,-8 L8.6,${-10 - up * 3}`, INK, 2.8) + l(`M-5,-8 L-8.6,${-10 - up * 3} M5,-8 L8.6,${-10 - up * 3}`, '#ff5a3c', 1.4) +
  [-1, 1].map((k) => at(k * 9, -11 - up * 3, [k, 1], 0, p('M-2,2 C-4,-2 -2,-6 1,-7 L.6,-3 L3.6,-6 C5.4,-3 4,2 1,3Z', '#ff5a3c', 1.1) + l('M-1.4,-.4 q0,-2 1,-3', '#ffb09a', 0.8))).join('') +
  p('M-7.6,-4 C-7.6,-10 7.6,-10 7.6,-4 C6,.4 -6,.4 -7.6,-4Z', '#ff5a3c', 1.4) + p('M-6,-2.6 Q0,1 6,-2.6 Q3,-.2 0,-.2 Q-3,-.2 -6,-2.6Z', '#b02a1c') + l('M-4.6,-6.4 q1.4,-1.6 3,-1.4', '#ffc0a8', 0.9) + l('M-2.4,-8 v-2.6 M2.4,-8 v-2.6', INK, 1) + dots([[-2.4, -11.2], [2.4, -11.2]], 3, '#fff', 0.5) + dots([[-2.4 + eyes, -11.2], [2.4 + eyes, -11.2]], 1.2, INK) + l(mouth, INK, 0.7);

// ---------- goods ----------
/** Speech or thought bubble with something in it. The tail points to 0, 0. */
export const bubble = (cx, cy, rx, ry, ...kids) => p(`M0,0 L${cx * 0.62 - 3},${cy * 0.62} L${cx * 0.62 + 5},${cy * 0.6}Z`, '#fffaf0', 2.2) + e(cx, cy, rx, ry, '#fffaf0', 2.2) + p(`M${cx - rx * 0.86},${cy + ry * 0.3} Q${cx},${cy + ry * 1.3} ${cx + rx * 0.86},${cy + ry * 0.3} Q${cx + rx * 0.6},${cy + ry * 0.94} ${cx},${cy + ry * 0.94} Q${cx - rx * 0.6},${cy + ry * 0.94} ${cx - rx * 0.86},${cy + ry * 0.3}Z`, '#e2c79a') + p(`M${cx * 0.5 - 1.4},${cy * 0.5} L${cx * 0.7 - 1.6},${cy * 0.72} L${cx * 0.7 + 3},${cy * 0.72}Z`, '#fffaf0') + at(cx, cy, 1, 0, kids);
/** Short lines of surprise around a point. */
export const zap = (x, y, r1, r2, n, col = C.gold, w = 2, from = 0, to = Math.PI * 2) => { const d = range(n, (i) => { const a = from + ((to - from) * i) / (n - (to - from > 6 ? 0 : 1)); return `M${x + Math.cos(a) * r1},${y + Math.sin(a) * r1} L${x + Math.cos(a) * r2},${y + Math.sin(a) * r2}`; }); return l(d, INK, w + 1.6) + l(d, col, w); };
export const sweat = (x, y, k = 1) => at(x, y, k, 0, p('M0,-3.4 q3,4 0,6 q-3,-2 0,-6Z', '#8fd6ff', 0.8));
export const arm = (pts, w, col, shade, hi, side) => limb(pts, w, col, { shade, hi, side });
