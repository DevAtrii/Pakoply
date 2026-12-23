// Extra helpers for the first six Faisalabad paintings: whole people with full faces, animals, speech bubbles and joke timing.
import { C, INK, SKIN, at, c, dark, dots, e, g, hand, head, l, limb, lite, p, range, rng } from './kit-a.mjs';

export const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
/** A soft shadow or light laid over a shape. */
export const veil = (d, col = '#1c0f24', o = 0.35) => p(d, col, 0, INK, `opacity="${o}"`);

/** A hand drawn once per kind, skin and ink, then reused. Hands are heavy and there are many of them. */
export const palm = (s, x, y, k, rot, kind, skin = SKIN.tan, w = 1.3) => s.put(s.sym(`${kind}${skin[0]}${w.toFixed(1)}`, () => hand(kind, skin, w)), x, y, k, rot);
/** Truck-art flower like the one in kit-a, each ring of petals one path, so it weighs half as much. */
export function bloom(s, a = C.rani, b = C.cream, mid = C.gold) {
  const ring = (n, from, petal) => list(n, (i) => { const t = from + (i / n) * Math.PI * 2; return petal.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => `${(x * Math.cos(t) - y * Math.sin(t)).toFixed(2)},${(x * Math.sin(t) + y * Math.cos(t)).toFixed(2)}`); }).join('');
  return s.sym(`bloom${a}${b}${mid}`, () => p(ring(4, Math.PI / 4, 'M0,-5 Q4,-9 1.6,-13 Q0,-11 -1.6,-13 Q-4,-9 0,-5Z'), C.par, 0.6) + p(ring(8, 0, 'M0,-2 C-4,-5 -3,-9 0,-9.6 C3,-9 4,-5 0,-2Z'), a, 0.7) + p(ring(8, Math.PI / 8, 'M0,-1 C-2.2,-3 -1.8,-5.4 0,-6 C1.8,-5.4 2.2,-3 0,-1Z'), b) + c(0, 0, 2.3, mid, 0.7) + c(-0.6, -0.6, 0.7, '#fff'));
}

// ---------- whole people ----------
/**
 * Somebody about 64 tall with the feet at x, y and a full face. Arms are [elbow x, elbow y, hand x, hand y, hand kind, turn]
 * with the feet at 0 and up negative. `light` is the side of the page the light comes from. `turn` = [seconds, head] changes
 * the face during a joke.
 */
export function figure(s, o) {
  const { x = 0, y = 0, k = 1, dir = 1, light = -1, skin = SKIN.tan, top = C.cream, fill = top, sleeve = top, bottom = lite(top, 0.4), vest, scarf, walk = 0, lean = 0, back = [-11, -30, -9, -20, 'grip'], front = [11, -30, 12, -20, 'grip'], hold = '', shoes = '#5b2c14', w = 2, long = 0, trim, inner = '', over = '', neck = true, behind = '', head: h = {}, turn, legs = true } = o;
  const D = dark(top, 0.32), bd = dark(bottom, 0.28), right = light * dir < 0;
  const arm = ([ex, ey, hx, hy, kind = 'grip', bend], sx, far) => {
    const a = bend ?? (Math.atan2(hy - ey, hx - ex) * 180) / Math.PI, t = 0.8, cx = ex + (hx - ex) * t, cy = ey + (hy - ey) * t;
    return limb([[sx, -39.5], [ex, ey], [cx, cy]], 5.4, sleeve !== top ? sleeve : far ? dark(top, 0.16) : top, { ink: w * 0.62, shade: D, hi: lite(top, 0.3), side: right ? 1 : -1 }) + palm(s, hx - (hx - ex) * 0.12, hy - (hy - ey) * 0.12, 0.56, a, kind, skin, 2);
  };
  const leg = (q, m, col, b) => p(`M${q - 4},-17 Q${q - 5 + m * 0.4},-8 ${q - 3.6 + m},-2.4 h6.4 Q${q + 5 + m * 0.4},-9 ${q + 4},-17Z`, col, w * 0.7) + l(`M${q - 1 + m * 0.4},-13 L${q - 0.6 + m},-4`, b, 0.7) + p(`M${q - 4 + m},-3 h7 q4,.8 4,3.4 h-11.6 q-.8,-2 .6,-3.4Z`, shoes, w * 0.6);
  const face = (q) => head(s, { x: 0.6, y: -53, s: 0.62, light: light * dir, skin, w: w * 0.95, ...q });
  const hem = -13 + long;
  const F = `M-7.6,-43 Q0,-46 7.6,-43 C9.8,-36 9.4,-28 ${11.6 + walk * 0.3},${hem} Q0,${hem + 3.4} ${-11.6 + walk * 0.3},${hem} C-9.4,-28 -9.8,-36 -7.6,-43Z`;
  const body = s.form(F, fill, [p(right ? `M2.6,-47 C6,-36 5,-24 6,${hem + 5} L15,${hem + 5} L13,-47Z` : `M-2.6,-47 C-6,-36 -5,-24 -6,${hem + 5} L-15,${hem + 5} L-13,-47Z`, D, 0, INK, 'opacity=".55"'), l(`M-4,-26 Q-6,-20 -6.4,${hem} M3,-25 Q4,-20 4.4,${hem}`, D, 0.8), inner, trim ? l(`M${-12},${hem - 0.6} Q0,${hem + 2.8} 12,${hem - 0.6}`, trim, 1.6) : ''], w);
  const collar = neck ? p('M-2.6,-47 h5.6 l1.2,4.4 q-4,3 -7.6,0Z', skin[1], w * 0.6) + p('M-4.4,-44.4 Q0,-40 4.6,-44.4 L5.4,-42 L.4,-37 L-5,-42Z', lite(top, 0.25), w * 0.5) + l('M.4,-37 V-27', D, 0.7) + dots([[0.4, -34], [0.4, -30.6]], 1.1, C.gold, 0.3) : '';
  const coat = vest ? p('M-7.4,-43 L-3,-44 L-1,-24 L-9.6,-23.4 Q-10,-35 -7.4,-43Z M7.4,-43 L3.4,-44 L1.8,-24 L9.8,-23.4 Q10,-35 7.4,-43Z', vest, w * 0.6) + l('M-3,-43 L-1,-25 M3.4,-43 L1.8,-25', C.gold, 0.8, 'stroke-dasharray=".8 1"') : '';
  const cloth = scarf ? p('M-8,-44 Q0,-34 8,-44 L9.6,-39 Q2,-29.6 -4,-32 L-7,-17 L-11,-18 Q-11,-36 -8,-44Z', scarf, w * 0.6) + l('M-7,-41 Q1,-31.4 9,-40', C.gold, 0.8) : '';
  return at(x, y, [k * dir, k], 0, legs ? leg(-3.4, -walk, bd, dark(bd, 0.3)) + leg(3.4, walk, bottom, bd) : '', at(0, 0, 1, lean, behind, back ? arm(back, -6.4, true) : '', body, collar, coat, cloth, over, turn ? mv('off', turn[0], face(h)) + mv('on', turn[0], face({ ...h, ...turn[1] })) : face(h), front ? arm(front, 6.4, false) + (hold ? at(front[2], front[3], 1, 0, hold) : '') : hold));
}

// ---------- animals ----------
/** A Punjabi goat looking right: long drooping ears, curved nose. The neck ends at y = 32. `mouth`: shut, chew or grin. */
export function goatHead(s, { fur = '#fff0d8', patch = '#a5562a', mouth = 'chew', eyes = 'open', hold = '' } = {}) {
  const D = dark(fur, 0.28), P = dark(patch, 0.35);
  const far = p('M2,-8 C1,-16 -5,-21 -12,-20 C-7,-17 -4,-13 -3,-7Z', '#6b5148', 1.4) + l('M-7,-18.4 l1.6,-1.6 M-4,-15.6 l1.8,-1.6 M-2,-12 l2,-1.2', '#a88a78', 0.7);
  const F = 'M-20,34 C-17,20 -15,8 -11,-2 C-8,-10 0,-12.6 6,-8 C12,-4 18,1 19.4,5.6 C20,10 16,12.6 11.6,11.6 C8,13 4,12.4 1,10 C2,18 5,26 9,34Z';
  const body = s.form(F, fur, [p('M-14,-6 C-10,-14 4,-14 7,-6 C2,-1 2,6 -4,8 C-10,8 -14,2 -14,-6Z', patch), p('M-4,8 C0,12 0,24 6,36 L18,36 L4,10Z M4,10 Q12,13 20,8 L18,14 H4Z', D, 0, INK, 'opacity=".6"'), l('M-13,14 q3,3 2,8 M-9,12 q3,4 3,9 M-15,22 q3,3 3,9', D, 0.9), l('M10,-2 Q14.6,.4 17,4', '#fff', 1.2, 'opacity=".8"')], 2.4);
  const eye = eyes === 'happy' ? l('M1.4,-1.4 Q4.4,-5 7.2,-1', INK, 1.5) : p('M1,-1.6 Q4.4,-6 8,-1.4 Q4.4,1.4 1,-1.6Z', '#ffd98a', 1) + p('M2.8,-2.3 h3.4 v1.4 h-3.4Z', INK) + l('M1,-1.6 Q4.4,-6.4 8.2,-1.4', INK, 1.5);
  const lips = { chew: l('M18.6,8.6 Q14,11 9,7.6', INK, 1.3) + c(10.6, 6.4, 2, '#e4563f', 0, INK, 'opacity=".4"'), shut: l('M18.6,8.4 Q14,9.8 9.6,7.8', INK, 1.3), grin: p('M19,7 Q13,9.4 7.6,5.4 Q8.6,13 14.6,12.6 Q18.6,12 19,7Z', '#7a1720', 1) + p('M18,8 Q13.4,10 9,7.2 L9.8,9.4 Q14,11.2 17.6,10Z', '#fffaf0', 0.4) }[mouth];
  return p('M8,11 q2,7 -1,12 q-5,-4 -4,-12Z', D, 1.1) + far + body + p('M-3,-9 C-4,-18 -10,-23 -18,-21 C-12,-19 -9.4,-14 -9,-6Z', '#8a6a5c', 1.6) + l('M-12,-19 l1.6,-2 M-8.6,-16.4 l2.6,-2 M-7,-12.6 l3,-1.4', '#c9ab96', 0.8) +
    p('M-7,-5 C-14,-3 -18,6 -16,16 C-15.4,19 -12,18.6 -10.6,15.6 C-8,10 -4.6,4 -3.6,-2.6Z', patch, 1.7) + p('M-7.6,-1 C-12,2 -14.6,8 -13.6,14 C-10.6,11 -7.6,5 -6.6,0Z', '#f0a58c', 0, INK, 'opacity=".75"') + eye + l('M1,-6.6 Q4,-8.6 7,-6.4', P, 1.1) + l('M15.8,3.4 q1.6,-.6 2.2,1', INK, 1.4) + lips + hold;
}

/** A donkey's head looking right, ears up. The neck ends at y = 36. */
export function donkeyHead(s, { fur = '#a9a3c4', eyes = 'open', mouth = 'shut', gaze = 0, over = '' } = {}) {
  const D = dark(fur, 0.34), L = lite(fur, 0.55);
  const ear = (x, a, near) => at(x, -9, 1, a, p('M-3.6,2 C-6.4,-8 -4,-17 .6,-21 C5,-16 5.6,-6 3,2Z', near ? fur : D, 1.8) + p('M-1.8,0 C-3.4,-7 -2,-13 .4,-16.6 C2.8,-12 2.8,-6 1.4,0Z', near ? '#f2b6a6' : '#b9798a') + l('M-3,-7 q1,-1 .6,-3', INK, 0.6));
  const F = 'M-22,38 C-20,22 -17,8 -13,-1 C-9,-12 2,-14 8,-8 C15,-3 23,3 26.6,8.4 C29.6,13 28,20 22.4,20.6 C17,21.4 13,19 9,15 C6,13.6 3,13 1,12 C2,20 5,28 9,38Z';
  const body = s.form(F, fur, [p('M17,3 C21,4 32,10 30,18 C26,24 17,22 13,18 C12,12 13,6 17,3Z', L), p('M1,12 C-2,16 2,28 6,40 L20,40 L8,14Z M-13,-2 Q-16,10 -16,38 H-24Z', D, 0, INK, 'opacity=".55"'), l('M-9,14 q3,5 2,11 M-5,18 q2,5 2,10', D, 1), l('M8,-5 Q14,-1 18,3', '#fff', 1.3, 'opacity=".7"')], 2.6);
  const eye = eyes === 'happy' ? l('M-.4,-.6 Q3.6,-5 7.6,0', INK, 1.7) : eyes === 'shut' ? l('M-.4,-1 Q3.6,2.4 7.6,-.6', INK, 1.6) + l('M.6,.4 l-1,1.4 M3.4,1.4 v1.6 M6.4,.8 l1,1.4', INK, 0.8) : p('M-.8,-.4 Q3.4,-7 8.4,-.2 Q3.6,3.4 -.8,-.4Z', '#fffaf0', 1) + c(3.8 + gaze, -1.2, 2, '#3a1d10') + c(4.5 + gaze, -2, 0.7, '#fff') + l('M-1.2,-.2 Q3.4,-7.6 8.8,-.2', INK, 1.7) + l('M-.6,-1.6 l-2,-1.2 M1,-3.8 l-1.4,-1.8', INK, 0.9);
  const lips = { shut: l('M27.6,16 Q22,18.6 16.6,14.6', INK, 1.4), smile: l('M27.6,14.6 Q21,20 14,12.4 M15.4,11.4 l-2.6,1', INK, 1.5), grin: p('M28.4,13 Q20,17.4 12.6,10 Q13.6,20.6 22,20.4 Q27.6,19.6 28.4,13Z', '#7a1720', 1.2) + p('M27.4,14 Q20,17.6 13.8,11.8 L14.8,15 Q20.6,19.4 26.6,17.2Z', '#fffaf0', 0.6) + l('M17,14.4 l-.4,2.6 M20,15.8 v2.6 M23.4,15.8 l.4,2.4', INK, 0.5) }[mouth];
  const mane = p('M-13,-3 q-5,-2 -5,3 q-4,0 -3,5 q-4,1 -2.6,6 q-4,2 -2,7 q-3,3 -1,8 l4,8 C-20,24 -17,8 -12,-2Z', '#3f355c', 1.4) + p('M-4,-13 q1,-6 6,-5 q-2,2 0,3 q4,-2 6,1 q-2,1 -1,4 q-3,4 -8,3 q-4,-1 -3,-6Z', '#3f355c', 1.2);
  return ear(-2, 12, false) + mane.slice(0, 0) + body + mane + ear(-7, -14, true) + eye + l('M-.6,-6.6 Q3,-9.4 7,-6.8', D, 1.3) + l('M22.4,8.6 q2.4,-.4 2.8,2', INK, 1.7) + lips + over;
}

/** A white hen looking right, feet at 0, 0, about 22 tall. `shock` opens her beak and eyes. */
export function hen(s, { col = '#fffaf0', shock = false, wing = true } = {}) {
  const D = dark(col, 0.2);
  return l('M-2,-4 V0 M-2,0 l-3,.6 M-2,0 l3,.6 M3,-4 V0 M3,0 l-3,.6 M3,0 l3,.6', '#e08a1c', 1.1) + p('M-10,-12 C-16,-13 -17,-19 -14.6,-22 C-12.6,-20.6 -12,-19 -11,-18 C-11.6,-21 -10,-23.6 -8.6,-24 C-7,-21 -7,-18 -5,-15Z', C.ver, 1) + p('M-10,-20.6 q-1,3 1,5 M-13.6,-20 q0,3 2,4.6', 'none', 0.6) +
    s.form('M-11,-13 C-12,-5 -5,-3 1,-3.4 C7,-4 9.4,-9 8,-14 C7.4,-17 8.4,-19 8,-22 C7,-26 1,-26 0,-21.6 C-1,-17 -3,-16 -6,-15.6 Q-9,-15.4 -11,-13Z', col, [veil('M-12,-10 Q-2,-4 9,-12 L9,0 H-12Z', D, 0.8), l('M3,-14 q1.4,1.4 2.8,0 M1.4,-11.4 q1.4,1.4 2.8,0 M4.4,-11 q1.4,1.4 2.8,0', D, 0.7)], 1.5) +
    (wing ? p('M-8,-12.6 C-4,-15 1,-13.4 1.6,-11 C0,-6.6 -6,-6.4 -8.6,-8.4 L-6.6,-8.8 L-9.4,-10.4Z', col, 1) + l('M-5.6,-10.4 q2,1.4 4.4,0', D, 0.7) : '') +
    p('M1,-24.4 q-1.4,-4 1,-4 q.6,-2.6 2.6,-.6 q2.4,-1.4 2.6,2 q.4,1.6 -1,2.6Z', C.ver, 0.9) + (shock ? p('M8,-22.6 L13.6,-24.4 L10,-21 L13,-18.4 L7.8,-19.6Z', C.mar, 0.9) : p('M8,-22 L12.6,-20.6 L7.8,-19.4Z', C.mar, 0.9)) + p('M6.4,-19.2 q2.6,2.4 .6,4.2 q-2.4,-1 -.6,-4.2Z', C.ver, 0.7) + c(4.6, -21.8, shock ? 1.8 : 1.3, '#fff', 0.6) + c(4.9, -21.8, 0.7, INK);
}

// ---------- signs ----------
/** Speech bubble w wide and h high around 0, 0, with its tail ending at tx, ty. */
export const bubble = (w, h, tx, ty, ...kids) => {
  const a = Math.atan2(ty, tx), at2 = (q) => `${Math.cos(q) * w * 0.47},${Math.sin(q) * h * 0.47}`;
  const blob = `M0,${-h / 2} C${w * 0.34},${-h * 0.54} ${w * 0.52},${-h * 0.3} ${w / 2},0 C${w * 0.52},${h * 0.32} ${w * 0.3},${h * 0.52} 0,${h / 2} C${-w * 0.32},${h * 0.54} ${-w * 0.53},${h * 0.28} ${-w / 2},0 C${-w * 0.52},${-h * 0.32} ${-w * 0.3},${-h * 0.52} 0,${-h / 2}Z`;
  const tail = `M${at2(a - 0.3)} L${tx},${ty} L${at2(a + 0.3)}`;
  return p(tail, '#fffaf0', 2.4) + p(blob, '#fffaf0', 2.4) + p(tail, '#fffaf0') + veil(`M${-w * 0.46},${h * 0.16} C${-w * 0.2},${h * 0.44} ${w * 0.3},${h * 0.4} ${w * 0.48},${-h * 0.06} C${w * 0.5},${h * 0.3} ${w * 0.3},${h * 0.48} 0,${h * 0.47} C${-w * 0.28},${h * 0.5} ${-w * 0.44},${h * 0.34} ${-w * 0.46},${h * 0.16}Z`, '#e2c79a', 0.8) + kids.flat(9).join('');
};
export const drop = (x, y, k = 1, rot = 0) => at(x, y, k, rot, p('M0,-4 q3.4,4.4 0,6.4 q-3.4,-2 0,-6.4Z', '#8fdcff', 0.8), l('M-.8,.6 q.2,.8 .9,1', '#fff', 0.6));
export const bang = (x, y, k = 1, rot = 0, col = C.ver) => at(x, y, k, rot, p('M-2.4,-12 Q0,-14 2.6,-12 L1.4,-3 Q0,-2 -1.2,-3Z', col, 1.4), c(0, 1.6, 2, col, 1.4));
/** Short lines of surprise around a point. */
export const burst = (x, y, r1, r2, n = 8, col = C.gold, w = 1.8, from = 0, to = Math.PI * 2) => { const d = range(n, (i) => { const a = from + ((to - from) * i) / (to - from > 6.2 ? n : n - 1); return `M${x + Math.cos(a) * r1},${y + Math.sin(a) * r1} L${x + Math.cos(a) * r2},${y + Math.sin(a) * r2}`; }); return l(d, INK, w + 1.6) + l(d, col, w); };

// ---------- joke timing ----------
/** Something that moves with class `cls`, starting at t seconds. */
export const mv = (cls, t, ...kids) => g(`class="${cls}"${t === undefined ? '' : ` style="--d:${t}s"`}`, kids);
/** Classes every joke may use: on, off, pop and hop. All start at --d. */
export const MOVES = `.on{animation:on .01s both}.off{animation:off .01s both}@keyframes on{from{opacity:0}}@keyframes off{to{opacity:0}}
.pop{transform-box:fill-box;transform-origin:center;animation:pop .35s cubic-bezier(.3,1.7,.5,1) both}@keyframes pop{from{transform:scale(0)}}
.hop{animation:hop .28s 3 ease-out both}@keyframes hop{50%{transform:translateY(-4px)}}`;
/** Goes last in the style, so it wins over the delays in the short rules. */
export const DELAY = '[style]{animation-delay:var(--d)}';
/** A dupatta over the hair for `head({ hair, over })`: `veilOver` is the cloth, `parting` the hair that shows. */
export const parting = (h) => p('M-7.6,4 C-10,-6 -7,-15 1,-15.4 C8,-15.4 11.6,-9 10.2,-3 C9.6,-7 6,-10 2.8,-11 C-2,-10 -6,-6 -7.6,4Z', h, 0.8);
export const veilOver = (col, trim = C.gold, w = 2) => p('M10.8,-7 C10,-15.6 4,-18.8 -1.4,-18.4 C-10.8,-17.8 -15,-10 -14.4,0 C-14,8 -15,13 -17,18 C-12,24 -4,24 5,19 C-2,17 -7.4,8 -8,2 C-8.6,-6 -5,-13 2.4,-13.2 C6.6,-13.2 9,-10.6 10.8,-7Z', col, w) + veil('M-9,-13 C-14,-6 -12,8 -15,18 L-9,20 C-9.6,8 -11.6,-2 -7,-12Z', dark(col, 0.5), 0.45) + l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,8 -2,17 4.4,19', trim, w * 0.8) + l('M-3,-17 Q-9,-13 -10.6,-4', lite(col, 0.5), 0.8);

// ---------- things ----------
/** A row of book spines from x to x + w standing on y. */
export function books(x, y, w, h, seed, cols = [C.ver, C.cob, C.par, C.mar, C.rani, C.teal, C.cream, '#7a58c4']) {
  const q = rng(seed), sets = cols.map(() => '');
  let bands = '', q0 = x;
  while (q0 < x + w - 2) {
    const b = Math.min(2.2 + q() * 2.6, x + w - q0), t = h * (0.72 + q() * 0.28), i = Math.floor(q() * cols.length);
    sets[i] += `M${q0},${y} v${-t} h${b} v${t}Z`;
    if (b > 2.4) bands += `M${q0 + 0.7},${y - t * 0.76} h${b - 1.4} M${q0 + 0.7},${y - t * 0.2} h${b - 1.4}`;
    q0 += b;
  }
  return sets.map((d, i) => (d ? p(d, cols[i], 0.5) : '')).join('') + l(bands, C.gold, 0.6);
}
/** Cog wheel with n teeth. */
export const cog = (x, y, r1, n, col, w = 1.4) => {
  const o = (a, q) => `${x + Math.cos(a) * q},${y + Math.sin(a) * q}`, step = (Math.PI * 2) / n;
  return p(list(n, (i) => `${i ? 'L' : 'M'}${o(i * step, r1 * 0.8)} L${o(i * step + step * 0.12, r1)} L${o(i * step + step * 0.42, r1)} L${o(i * step + step * 0.54, r1 * 0.8)}`).join(' ') + 'Z', col, w) + c(x, y, r1 * 0.52, dark(col, 0.3), w * 0.6) + c(x, y, r1 * 0.2, C.cream, w * 0.6) + l(`M${o(3.6, r1 * 0.68)} A${r1 * 0.68},${r1 * 0.68} 0 0 1 ${o(4.9, r1 * 0.68)}`, lite(col, 0.6), w * 0.7);
};
/** Umbrella seen from the side, its top at 0, 0. */
export const umbrella = (w, h, cols, ink = 2.4) => {
  const n = cols.length, X = (i) => -w / 2 + (w * i) / n;
  return p(list(n, (i) => `M0,0 Q${X(i) * 0.72},${h * 0.16} ${X(i)},${h} q${w / n / 2},${-h * 0.2} ${w / n},0 Q${X(i + 1) * 0.72},${h * 0.16} 0,0Z`).filter((_, i) => i % 2).join(''), cols[1], ink * 0.5) + list(n, (i) => (i % 2 ? '' : p(`M0,0 Q${X(i) * 0.72},${h * 0.16} ${X(i)},${h} q${w / n / 2},${-h * 0.2} ${w / n},0 Q${X(i + 1) * 0.72},${h * 0.16} 0,0Z`, cols[i], ink * 0.5))).join('') +
    veil(`M0,0 Q${w * 0.36},${h * 0.16} ${w / 2},${h} q${-w / n / 2},${-h * 0.2} ${-w / n},0 q${-w / n / 2},${-h * 0.2} ${-w / n},0 Q${w * 0.16},${h * 0.2} 0,0Z`, '#1c0f3a', 0.28) + l(`M0,0 Q${-w * 0.36},${h * 0.16} ${-w / 2},${h}` + list(n, () => ` q${w / n / 2},${-h * 0.2} ${w / n},0`).join('') + ` Q${w * 0.36},${h * 0.16} 0,0Z M0,0 v${-h * 0.14}`, INK, ink) + l(`M${-w * 0.12},${h * 0.16} Q${-w * 0.28},${h * 0.3} ${-w * 0.36},${h * 0.6}`, '#fff', ink * 0.45);
};

/** A long piece of cloth following a path: gold edges, a print, soft folds. */
export const ribbon = (d, print, col, w = 20, fold = '13 19') => {
  const cut = 'stroke-linecap="butt"';
  return l(d, INK, w + 5, cut) + l(d, C.gold, w, cut) + l(d, col, w - 4, cut) + l(d, print, w - 4, cut) + l(d, dark(col, 0.55), w, `${cut} stroke-dasharray="${fold}" opacity=".3"`) + l(d, '#fff', w, `${cut} stroke-dasharray="2.4 29.6" stroke-dashoffset="-20" opacity=".4"`);
};
/** A roll of cloth seen from its end, r big. */
export const roll = (x, y, q, col, w = 1.2) => c(x, y, q, col, w) + l(`M${x},${y} q${q * 0.3},${-q * 0.2} ${q * 0.24},${q * 0.2} q${-q * 0.3},${q * 0.36} ${-q * 0.6},${-q * 0.06} q${-q * 0.1},${-q * 0.7} ${q * 0.56},${-q * 0.66} q${q * 0.62},${q * 0.1} ${q * 0.52},${q * 0.72}`, dark(col, 0.45), w * 0.7) + l(`M${x - q * 0.68},${y - q * 0.2} q${q * 0.1},${-q * 0.4} ${q * 0.4},${-q * 0.52}`, '#fff', w * 0.8);
