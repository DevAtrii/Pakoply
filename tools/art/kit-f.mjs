// Extra helpers for five Faisalabad places: birds, a deer, leaves, roses, shop things and a street dog. Builds on kit-b.
import { Art, C, INK, at, c, dark, dots, e, joint, light, ln, mass, mix, n, p, person, tidy, times, tube, tufts } from './kit-b.mjs';

export const TAU = Math.PI * 2;
export const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
export const xy = (q) => `${n(q[0])} ${n(q[1])}`;

/** kit-b's picture, but a joke also answers `<file>#<place id>-still` by showing its last frame, because <img> hides the reduced-motion setting. */
export class Picture extends Art {
  svg(body, css = '') {
    if (!css) return super.svg(body);
    const still = ':target~g *{animation-duration:1ms!important;animation-delay:0s!important}';
    return super.svg(body, css + still).replace('</style>', `</style><g id="${this.id}-still"/>`);
  }
}

// ---------- jokes ----------
export const ON = 'opacity:1;', OFF = 'opacity:0;';
export const cls = (name, ...inner) => `<g class="${name}">${inner.join('')}</g>`;
export const tf = (x = 0, y = 0, rot = 0, s = 1) => `transform:translate(${n(x)}px,${n(y)}px)${rot ? ` rotate(${n(rot)}deg)` : ''}${s === 1 ? '' : ` scale(${Array.isArray(s) ? s.join(',') : s})`}`;
/** Appears at a moment, with no fade. */
export const from = (ms, end) => ({ ease: 'step-end', stops: [[0, 'opacity:0'], [ms, 'opacity:1'], [end, 'opacity:1']] });
export const until = (ms, end) => ({ ease: 'step-end', stops: [[0, 'opacity:1'], [ms, 'opacity:0'], [end, 'opacity:0']] });

// ---------- plants ----------
/** Broad-leaved foliage: a tufted mass with a lit side, darker holes and single leaves. */
export function leaves(a, pts, col, { step = 7, out = 3, w = 1.8, count = 16, size = 1 } = {}) {
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const leaf = (x, y, t, l) => { const [dx, dy] = [Math.cos(t) * l, Math.sin(t) * l]; return `M${n(x)} ${n(y)}q${n(dx * 0.5 - dy * 0.4)} ${n(dy * 0.5 + dx * 0.4)} ${n(dx)} ${n(dy)}q${n(-dx * 0.5 + dy * 0.4)} ${n(-dy * 0.5 - dx * 0.4)} ${n(-dx)} ${n(-dy)}Z`; };
  const some = (many, hi) => list(many, () => leaf(a.between(x0, x1), a.between(y0, y0 + (y1 - y0) * (hi ? 0.62 : 1)), a.between(0.3, 2.6), a.between(3.4, 5.4) * size)).join('');
  return a.solid(tufts(pts, step, out), col, { w, sh: dark(col, 0.4), dx: -3, dy: -3, inside: mass(p(some(count, 0), dark(col, 0.24)) + p(some(count, 1), light(col, 0.3))) });
}
/** Grass tufts in one light path, leaving out the places where something will stand. */
export function blades(a, x0, x1, y0, y1, count, col, tall = 4, w = 1, skip = () => false) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = a.between(x0, x1), y = a.between(y0, y1), k = tall * a.between(0.8, 1.2);
    if (!skip(x, y)) d += `M${n(x)} ${n(y)}q${n(-k * 0.2)} ${n(-k * 0.6)} ${n(-k * 0.5)} ${n(-k)}M${n(x + 1.2)} ${n(y)}q0 ${n(-k * 0.7)} ${n(k * 0.2)} ${n(-k * 1.3)}M${n(x + 2.4)} ${n(y)}q${n(k * 0.2)} ${n(-k * 0.4)} ${n(k * 0.6)} ${n(-k * 0.7)}`;
  }
  return mass(ln(d, w, col));
}

// ---------- animals ----------
const CROW = '#2f3050', NAPE = '#9a96b4';
/** House crow, side view, looking right, feet at 0,0, about 28 long. */
export function crow(a, { beak = '', shades = false } = {}) {
  return a.stamp(ln('M-1 -3V.6M3 -3V.6M-3.4 .8h4M.8 .8h4.4', 1.3, '#4a3a34') +
    a.solid('M-15 -3L-7 -8.6C-6 -13 -2 -15.6 1.6 -16C3 -21 11 -21.6 12.6 -16.4C12.8 -9 8 -2.6 1 -2.6L-14 -.6Z', CROW, { w: 1.7, sh: '#1b1a30', hi: '#6a6c9c', inside: p('M-4 -14C2 -17 6 -15 10 -10C12 -13 12 -18 9 -20Q3 -21 2 -16Z', NAPE) + p('M3 -21.6Q14 -21 13 -14Q10 -17.6 5 -17Q3 -18 3 -21.6Z', CROW) }) +
    p('M-3 -11.6C2 -13 5 -10 3 -7C0 -3.6 -8 -3 -13 -2.4C-8 -5 -6 -8 -3 -11.6Z', '#4a4c78', 1.1) + ln('M-1 -10Q1 -8 -5 -5.4M-4 -9.6Q-4 -7.6 -8 -5', 0.7, '#8a8ec0') +
    p('M12.4 -18.4Q17 -18.6 20.4 -15.4Q16 -14.8 12.4 -15.2Z', '#4b4658', 1.2) + beak +
    (shades ? c(9.4, -17.6, 2.9, '#dff4f8', 1.2, '#8a4a22') + c(10, -17.6, 1.2, INK) + ln('M6.6 -18l-3 -.6', 1, '#8a4a22') : c(9.2, -17.6, 2.3, '#fff', 0.7) + c(10, -17.4, 1.2, INK)) + ln('M6.4 -20.4L11.6 -19.4', 1.1));
}
/** The same crow in the air: body, near wing and far wing apart, so the wings can beat. Its feet hold on at 0,0. */
export function flyer(a) {
  const wing = (col) => p('M0 0C-3 -8 -10 -17 -20 -21C-17.6 -18.4 -17 -17 -17.4 -15.6L-22 -16.4C-19 -13.6 -18 -12 -18 -10.6L-22 -10C-17 -7 -9 -2 -3 3Z', col, 1.6) + ln('M-3 -3L-16 -15.6M-3 -1L-16.4 -10.6', 0.8, '#8a8ec0');
  return {
    body: a.stamp(ln('M-3 -8L-1 -.4M1 -8L1.6 -.4M-2.6 .4h2.6M.6 .4h2.6', 1.3, '#4a3a34') +
      a.solid('M-20 -10L-9 -13.4C-4 -18 4 -19 8 -18.6C11 -22.6 18 -21 18.4 -16.6C17 -10 8 -6.6 0 -7L-19 -6.4Z', CROW, { w: 1.7, sh: '#1b1a30', hi: '#6a6c9c', inside: p('M4 -19Q9 -14 15 -12.6L19 -18Q14 -22 9 -20Z', NAPE) + p('M9.4 -21.4Q20 -22 19 -14.4Q15 -18.4 10 -17.8Z', CROW) }) +
      p('M18 -18.8Q22.6 -18.6 25 -15.6Q21 -14.8 17.8 -15.6Z', '#4b4658', 1.2) + c(14.6, -17.8, 2.3, '#fff', 0.7) + c(15.4, -17.6, 1.2, INK) + ln('M12 -20.8L17 -19.6', 1.1)),
    near: a.stamp(wing('#4a4c78')),
    far: a.stamp(wing('#23233c')),
  };
}
/** Peacock tail wide open, its middle at 0,0. */
export function fan(a, R, { from: t0 = -200, to: t1 = 20 } = {}) {
  const rad = (d) => (d * Math.PI) / 180;
  const pt = (d, q) => [Math.cos(rad(d)) * q, Math.sin(rad(d)) * q];
  const eye = a.stamp(p('M0 9C-4 4 -6.6 0 -6 -4C-5.4 -8.4 5.4 -8.4 6 -4C6.6 0 4 4 0 9Z', '#d8b32c', 0.9) + p('M0 6C-3 3 -5 0 -4.4 -3.4C-3.6 -6.4 3.6 -6.4 4.4 -3.4C5 0 3 3 0 6Z', '#c46a1e') + e(0, -2, 3.4, 3.6, '#22c3c9') + p('M0 1C-3.4 -1 -2.4 -4.4 0 -3.2C2.4 -4.4 3.4 -1 0 1Z', '#1b2a8c') + ln('M-4.4 -4.6q1.6 -2.4 4 -2.6', 0.9, '#fff3a8'));
  const many = 25, step = (t1 - t0) / (many - 1);
  let edge = `M${xy(pt(t0 - step * 0.6, R * 0.2))}`;
  for (let i = 0; i < many; i++) { const t = t0 + i * step; edge += `L${xy(pt(t - step * 0.42, R * 0.93))}Q${xy(pt(t - step * 0.3, R * 1.05))} ${xy(pt(t, R * 1.06))}Q${xy(pt(t + step * 0.3, R * 1.05))} ${xy(pt(t + step * 0.42, R * 0.93))}`; }
  edge += `L${xy(pt(t1 + step * 0.6, R * 0.2))}Z`;
  const ring = (q, count, s, off = 0) => times(count, (i) => { const t = t0 + ((i + off) * (t1 - t0)) / (count - 1 + off * 2); return eye(...pt(t, q), s, t + 90); });
  const barbs = times(many * 2 - 1, (i) => { const t = t0 + (i * step) / 2; return `M${xy(pt(t, R * 0.3))}L${xy(pt(t, R * (i % 2 ? 0.8 : 0.9)))}`; });
  const hairs = times(many * 2 - 2, (i) => { const t = t0 + ((i + 0.5) * step) / 2; return `M${xy(pt(t, R * 0.42))}L${xy(pt(t, R * 0.97))}`; });
  return a.solid(edge, '#1a9a78', { w: 2.6, sh: '#0d5e63', dx: -2.6, dy: -2, inside: ln(hairs, 1.4, '#0f6f66') + ln(barbs, 1, '#8fe08a') + c(0, 0, R * 0.36, '#12806f') + c(0, 0, R * 0.36, null, 1, '#f3d24a', { 'stroke-dasharray': '2 1.6' }) }) + ring(R * 0.9, many, R / 74) + ring(R * 0.72, 20, R / 82) + ring(R * 0.54, 14, R / 92);
}
/** Peacock neck and head, looking left (flip for right). The neck starts at 0,0. */
export function peaHead(a, { eye = 'open' } = {}) {
  const plume = times(5, (i) => { const t = -1.9 + i * 0.2; return `M0 -46L${n(Math.cos(t) * 13)} ${n(-46 + Math.sin(t) * 13)}`; });
  const tips = list(5, (i) => { const t = -1.9 + i * 0.2; return [Math.cos(t) * 13.6, -46 + Math.sin(t) * 13.6]; });
  return ln(plume, 1, '#1b2a8c') + dots(tips, 4.4, INK) + dots(tips, 3, '#22c3c9') +
    a.solid('M-13 16C-14 -8 -3 -20 -5 -32C-9 -34 -10 -44 -2 -47C7 -48 10 -40 8 -32C8 -18 15 -8 17 16Z', '#2456d8', { w: 2.2, sh: '#14258f', hi: '#6fb4ff', inside: ln('M-9 10q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0M-8 4q3 3 6 0q3 3 6 0q3 3 6 0M-6 -2q3 3 6 0q3 3 6 0q3 3 6 0M-6 -8q3 3 6 0q3 3 6 0M-4 -14q3 3 5 0q3 3 5 0M-3 -20q3 3 5 0q2 3 4 0M-3 -26q2 3 4 0q2 3 4 0', 0.8, '#6fd0ff') }) +
    p('M-6 -41.6L-15.6 -37.4Q-15 -35.4 -12.6 -35.6L-5 -36Z', '#ffd27a', 1.3) + ln('M-13.6 -36.8L-7 -38.2', 0.7) + p('M-6.6 -44Q0 -47.4 5.6 -42.6Q0 -44 -6.6 -41.6ZM-5.4 -36.4Q0 -34 5 -37.4Q3 -32 -3 -33.4Z', '#fff') +
    (eye === 'wide' ? c(-1.6, -39.8, 4, '#fff', 1) + c(-2.6, -40, 1.6, INK) : c(-1.6, -39.6, 2.7, '#fff', 0.8) + c(-2.2, -39.6, 1.7, INK) + c(-2.8, -40.2, 0.6, '#fff'));
}
/** Spotted deer from the shoulders up, looking left, chest at 0,0 and the body running off to the right. */
export function deer(a, { chew = '' } = {}) {
  const FUR = '#d98a3d', PALE = '#fff0d2';
  const spots = [[14, -14], [21, -18], [29, -16], [36, -19], [18, -7], [26, -9], [34, -10], [42, -13], [24, -1], [33, -3], [41, -5], [12, -3]];
  return p('M12 -52C6 -58 6 -68 10 -78C12 -72 13 -69 18 -66C17 -72 19 -78 24 -82C24 -74 23 -66 20 -60C24 -62 28 -62 31 -66C31 -58 24 -53 17 -50Z', '#a8733d', 1.8) + ln('M11 -56Q8 -64 10.6 -72M19 -60Q22 -68 22.6 -74', 0.9, '#ecc68c') +
    a.solid('M52 -22C40 -26 30 -26 22 -30C17 -34 16 -40 14 -46L-1 -40C2 -30 -2 -22 -3 -12C-4 0 0 10 8 14C10 22 9 28 10 34L9 50H17L20 34C20 28 24 24 30 22L52 22Z', FUR, { w: 2.6, sh: '#9a5426', hi: '#ffc67a', dx: -3, dy: -2.4, inside: p('M-3 -14C-3 0 2 12 10 14L16 20Q6 4 7 -14Q7 -30 4 -42L-1 -40Q1 -26 -3 -14Z', PALE) + dots(spots, 3.4, '#fff6e2') + ln('M16 -34Q30 -23 52 -20', 1.4, '#9a5426') }) +
    p('M13 -50C18 -58 27 -60 32 -57C29 -50 22 -45 14 -45Z', FUR, 2) + p('M16 -50Q22 -55 28 -55Q24 -49 16 -48Z', '#f7b7a0') +
    a.solid('M-15 -38C-15 -42 -10 -45 -6 -49C-2 -56 10 -57 14 -50C17 -44 12 -36 5 -35C-1 -31 -8 -30 -12 -31.6C-15 -32.6 -16 -35 -15 -38Z', FUR, { w: 2.4, sh: '#9a5426', hi: '#ffc67a', inside: p('M-16 -40Q-9 -41 -4 -36Q0 -32 -2 -29L-16 -30Z', PALE) + p('M2 -36Q10 -36 12 -42L14 -34L4 -31Z', PALE) }) +
    p('M-15.6 -39.4Q-14 -42.4 -11 -41Q-10.6 -38 -13.4 -36.8Q-15.8 -37 -15.6 -39.4Z', '#3a2430', 0.8) + chew +
    c(2.2, -47, 3.4, '#fff', 1) + c(1.2, -46.8, 2.3, '#3a1d10') + c(0.4, -47.8, 0.8, '#fff') + ln('M-1.4 -50Q2.4 -52.4 6 -49.6', 1.4) + ln('M5.4 -48.6l2.4 -1.6M5.6 -46.8l2.8 -.6', 0.9);
}

// ---------- people ----------
/** kit-b's full person with big body lines rounded to whole units and the face and hands left fine: a fifth lighter, looks the same. */
export function figure(a, o) {
  const big = (d) => (d.match(/-?\d+\.?\d*/g) ?? []).some((v) => Math.abs(v) > 30);
  const solid = a.solid;
  a.solid = (d, ...rest) => solid.call(a, big(d) ? tidy(d, true) : d, ...rest);
  const out = person(a, o).replace(/ d="([^"]+)"/g, (whole, d) => (big(d) ? ` d="${tidy(d, true)}"` : whole));
  a.solid = solid;
  return out;
}

/** Where kit-b's arm() puts the elbow, for stripes and patches on a sleeve. */
export function elbow(from, to, len = 14.5) {
  const side = from[0] < 0 ? -1 : 1;
  return [1, -1].map((k) => joint(from, to, len, len, k)).sort((q, t) => t[0] * side + t[1] * 0.9 - (q[0] * side + q[1] * 0.9))[0];
}
/** Adds more paint on top of a figure, in the figure's own units. */
export const dress = (body, more) => body.replace(/<\/g>$/, `${more}</g>`);

// ---------- garden ----------
/** Garden rose seen from the front, about 20 wide, with two leaves. */
export function rose(a, col, { w = 1.3, bare = false } = {}) {
  const [d, l] = [dark(col, 0.32), light(col, 0.45)];
  return a.stamp((bare ? '' : p('M-6 4L-9 2L-12 3L-14 2L-17 6L-15 9L-12 9L-10 11L-5 8ZM6 4L9 1L12 2L15 1L17 5L15 8L12 8L9 10L5 7Z', '#2f9a4a', w * 0.8) + ln('M-15 6L-6 6M15 5L6 5M-12 4l1 2M12 3l-1 2', 0.7, '#a4e07a')) +
    p('M0 9.4C-5 11.6 -10 8 -9 3C-12.6 0 -11 -7 -5.6 -7.4C-4 -11.6 4 -11.6 6 -8C11 -7.6 12.4 -1.6 9.4 2C10.4 7 5 11 0 9.4Z', col, w) + p('M-9 3C-8 7 -3 6 -1 4.4L0 9.4C-5 11.6 -10 8 -9 3ZM9.4 2C8 5.4 3 5.8 -1 4.4L0 9.4C5 11 10.4 7 9.4 2Z', d) +
    ln('M-9 3C-8 6.4 -3 6.4 -.6 4.6M9.4 2C8 5.4 3.6 6 -.6 4.6Q-.8 7 0 9.4M-5.6 -7.4Q-7.4 -4.6 -5.4 -2.4M6 -8Q3 -8.6 1 -7', w * 0.7) +
    p('M-5.6 -.4C-6.6 -5.6 -1 -8.4 3 -6.6C7 -4.8 6.4 1.6 2.4 3.8C-1 5.6 -5 3.6 -5.6 -.4Z', mix(col, d, 0.45), w * 0.8) + p('M-3 -.6C-3.2 -3.8 .4 -5 2.4 -3.4C4.4 -1.4 2.6 2 .2 2.2C-1.6 2.2 -3 1.2 -3 -.6Z', l, w * 0.6) + ln('M-1 .2Q-.6 -2.6 1.4 -1.4', w * 0.6) + ln('M-8.6 -2.4Q-8.2 -5.4 -6 -6M-3 -9.4Q0 -10.6 3 -9.4M8.6 -4.6Q9.8 -2.6 8.8 -.6', 1, l));
}
/** Tall palm: ringed trunk and a crown of drooping fronds. Foot at 0,0. */
export function palm(a, x, y, h, s, trunk, frond, w = 1.6, lean = 3) {
  const top = [x + lean, y - h];
  const t = a.solid(tube([[x, y], [x + lean * 0.3, y - h * 0.5], top], [3.6 * s, 2.6 * s, 2.2 * s]), trunk, { w, sh: dark(trunk, 0.35), inside: ln(times(Math.round(h / 5), (i) => `M${n(x - 5)} ${n(y - 3 - i * 5)}q5 2 ${n(10 + lean)} 0`), 0.8, dark(trunk, 0.45)) });
  const one = (deg, len, col) => { const t0 = (deg * Math.PI) / 180, [cx, cy] = [Math.cos(t0), Math.sin(t0)]; const tip = [cx * len, cy * len * 0.6 + len * 0.42], mid = [cx * len * 0.6, cy * len * 0.6 - len * 0.12]; return p(`M0 0Q${xy(mid)} ${xy(tip)}Q${n(mid[0] * 0.9)} ${n(mid[1] + len * 0.34)} 0 ${n(len * 0.1)}Z`, col, w * 0.8) + ln(`M0 .6Q${n(mid[0] * 0.96)} ${n(mid[1] + len * 0.1)} ${n(tip[0] * 0.92)} ${n(tip[1] - len * 0.03)}`, 0.7, light(col, 0.45)); };
  return t + at(...top, s, 0, [200, 340, 160, 20, 225, 315, 180, 0, 250, 290].map((deg, i) => one(deg, 19 + (i % 3) * 2.4, i % 2 ? frond : dark(frond, 0.2))).join('') + dots([[-2, 2], [2, 2.6], [0, 0]], 4, '#c9702a'));
}
/** A row of water drops flying along a curve. */
export const drops = (pts, size = 2) => pts.map(([x, y, s = 1, rot = 0]) => at(x, y, s, rot, p('M0 -3.4C1.8 -.8 2.2 2 0 2.4C-2.2 2 -1.8 -.8 0 -3.4Z', '#bfeffc', 0.9 * (size / 2)))).join('');
/** Green parakeet in flight, looking right. */
export const parrot = (a) => a.stamp(p('M-13 2L-4 -2C-2 -6 4 -7 7 -5C10 -5 11 -2 9 -1L6 2C2 5 -2 4 -4 2Z', '#3fbf5a', 1.2) + p('M9 -4Q12 -3 10 0L8 -1Z', C.red, 0.9) + p('M1 -2C-1 -9 -6 -13 -10 -13C-8 -9 -7 -4 -3 0Z', '#1f8f4a', 1.2) + c(6.4, -3.4, 0.9, INK) + ln('M4 -1q2 1 3 0', 1, C.pink));
/** Puts another head under the first one of a jointed figure, so a joke can swap them. */
export const swapHead = (body, name, extra) => body.replace(`<g class="${name}h">`, `${extra}<g class="${name}h">`);

// ---------- market ----------
/** A neon tube drawing: soft halo, coloured tube, white core. */
export const neon = (d, col, w = 1.4) => ln(d, w * 3.2, col, { opacity: 0.35 }) + ln(d, w * 1.3, col) + ln(d, w * 0.45, '#fff');
/** A plate of dahi bhallay, about 30 wide. */
export const foodPlate = (a) => a.stamp(p('M-15 0Q-9 7.4 0 7.4Q9 7.4 15 0Z', '#e8eef6', 1.9) + p('M2 7.2Q10 6.8 15 0H9Q7 5 2 7.2Z', '#a8b8d0') + e(0, 0, 15, 4.2, '#fff', 1.9) + ln('M-12.6 .8Q0 4.6 12.6 .8', 1, '#2a5bd7', { 'stroke-dasharray': '1.6 1.6' }) +
  p('M-11.6 -.6C-12 -5 -8 -6 -6.6 -8C-4 -11.6 4 -11.6 6.6 -8.4C8 -6 12 -5 11.6 -.6Q0 3.4 -11.6 -.6Z', '#fffaf0', 1.4) + p('M5 -9.6C8 -6 12 -5 11.6 -.6Q8 1.4 4 1.6Q9 -3 5 -9.6Z', '#cfd4ea') + p('M-6 -7.6Q-3 -11 1 -9.4Q-1 -6 -5 -5.4ZM3 -6Q6 -8.6 8.6 -5.4Q6 -2.8 3.4 -3.6Z', '#d9853a', 0.9) +
  ln('M-9 -3Q-6 -5.4 -4 -2.6T1 -2.4T5 -.6', 1.7, '#c2203a') + ln('M-3 -8.4Q0 -5 3 -8.8', 1.5, '#4fae3a') + dots([[-7.6, -5.6], [-1, -4.8], [6.6, -2], [1.6, -10.4]], 1.4, '#e4283f'));
/** The same plate upside down as a hat: sits on a head whose hair line is at 0,0 and top at about -8. */
export const plateHat = (a) => a.stamp(p('M-14 -3C-15 3 -13 8 -11.4 8.4C-9.4 8.4 -10 3 -8 1.6C-6.4 1 -6.6 6 -5 6.4C-3 6.4 -3.6 1.6 -1.6 1.4C.6 1.4 0 9.6 2 9.8C4.2 9.8 3.4 2 5.4 1.8C7.4 1.8 7 5.6 8.8 5.6C10.6 5.4 10 2 11.4 2.4C12.6 3 12 12 13.8 12C16 12 15 2 14 -3Z', '#fffaf0', 1.4) + ln('M-11.6 0v4M1.6 0v5.6M13 1v6', 1.5, '#c2203a') + ln('M-4.8 0v3.4M8.6 -1v3.6', 1.4, '#4fae3a') +
  e(0, -4, 17, 4.6, '#fff', 1.9) + ln('M-14 -3.4Q0 .8 14 -3.4', 1, '#2a5bd7', { 'stroke-dasharray': '1.6 1.6' }) + p('M-11 -6Q-8 -12.4 0 -12.4Q8 -12.4 11 -6Q0 -3 -11 -6Z', '#e8eef6', 1.6) + p('M4 -12Q9 -11 11 -6Q7 -4.8 4 -4.6Q8 -8 4 -12Z', '#a8b8d0') + e(0, -12, 5.4, 1.7, '#fff', 1.2));

// ---------- shoes ----------
/** Pairs of shoes seen from the side, toes to the right, soles on y 0, about 16 wide. */
export function footwear(a) {
  const pair = (one) => a.stamp(at(-3.4, -1.6, 1, 0, one) + at(1.6, 0, 1, 0, one));
  const sole = 'M-7 0V-2H7.4Q9.4 -1.4 8.4 0Z';
  return {
    chappal: pair(p('M-7 0V-2.4Q0 -3.4 8 -2.6Q9.4 -1 8 0Z', '#ff5a96', 1.3) + p('M0 -2.8Q1 -7.4 5 -7Q7.6 -6 7 -2.8Q5 -4.6 3.4 -2.8Z', C.gold, 1.2) + dots([[4.4, -5.4]], 1.6, '#fff')),
    peshawari: pair(p('M-7 -2L-7.4 -7Q-5 -8 -4 -5.4L0 -3.6Q4 -7.4 8 -5Q9.6 -3 8.4 -2Z', '#a4602c', 1.3) + p('M-1 -3L3 -6.6L4.4 -5.8L1.4 -2.4Z', '#e0a05c', 0.7) + p(sole, '#3a2418', 1.1)),
    jogger: pair(p('M-7 -2V-7.4Q-4 -8.6 -2 -7L2 -5.4Q8.4 -5 8.6 -2Z', '#fff', 1.3) + ln('M-1 -6.4l-1.4 2M1.4 -5.6l-1.4 2', 1, '#2a5bd7') + p('M-7 -4h4v2h-4Z', '#2a5bd7') + p(sole, '#e4382b', 1.1)),
    khussa: pair(p('M-7 0L-7 -5Q-3 -3.4 0 -4.6Q5 -6 8 -4Q10 -6 9 -8.4Q12.4 -7 11 -3Q10 0 7 0Z', '#ffc23a', 1.3) + dots([[0, -2.2], [3, -3], [6, -2.4], [-3.6, -2]], 1.4, '#e4283f')),
    heel: pair(p('M-7 0L-6 -9Q-2 -9 0 -5L4 -2.2Q8.6 -2.6 9 0H3L-3.4 -5.4L-5 0Z', '#e4283f', 1.3) + ln('M-4.6 -7.6Q-2 -7 0 -4.4', 0.9, '#ffb0a0')),
    boot: pair(p('M-6.4 -1.6V-14H1.4V-6.4Q8.4 -6 8.4 -1.6Z', '#2fae5a', 1.4) + ln('M-4.4 -12V-4', 1.4, '#a8f0b0') + p('M-6.8 -14.6H1.8V-12H-6.8Z', '#ffe27a', 1) + p(sole, '#1f6f3a', 1.1)),
    pump: pair(p('M-7 -2V-6Q-4 -5 -1 -5.6Q6 -7.4 8.6 -2Z', '#2b2333', 1.3) + ln('M2 -5Q5 -5 6.6 -3', 1, '#a8a0c0') + p(sole, '#6a5a80', 1)),
  };
}

// ---------- stadium ----------
const DOG = { fur: '#e8a24a', deep: '#a85a22', pale: '#fff3dc' };
/** Head of a street dog looking right, neck at 0,0. mouth: 'pant', 'bite' (jaws apart) or 'ball' (something round held in the teeth). */
export function dogHead(a, { mouth = 'pant', eye = 'open', look = [0.6, -0.8], lw = 2, ball = '' } = {}) {
  const jaw = mouth === 'bite' ? p('M8 -4C12 2 20 5 27 3Q30 0 26 -4L12 -10Z', DOG.pale, lw * 0.8) + p('M10 -9L26 -5Q25 1 18 0Q12 -1 10 -9Z', '#7a1424', 1) : mouth === 'pant' ? p('M9 -5C13 0 19 1 24 -2L24 -7L10 -9Z', DOG.pale, lw * 0.8) + p('M13 -6L23 -6Q22 -1 17 -2Q14 -3 13 -6Z', '#7a1424', 0.9) + p('M16 -4Q22 -5 22 -2Q23 6 19 7Q15 6 16 -4Z', '#f0686a', 1.1) + ln('M19 -2v5', 0.8, '#b83a50') : p('M8 -5C13 1 21 2 26 -2L24 -8L10 -9Z', DOG.pale, lw * 0.8);
  return p('M4 -26C1 -34 4 -40 8 -42C13 -38 14 -31 13 -26Z', DOG.deep, lw * 0.9) + p('M6.4 -29Q6 -35 8.6 -38Q11 -34 11 -29Z', '#f0a08a') + jaw + (mouth === 'ball' ? ball : '') +
    a.solid('M-7 -2C-12 -12 -10 -26 0 -30C8 -33 16 -29 18 -22L29 -17Q34 -14 32 -9.6Q29 -6 20 -7.6Q12 -6 8 -2Q2 4 -7 -2Z', DOG.fur, { w: lw, sh: DOG.deep, hi: '#ffd08a', dx: -2, inside: p('M9 -17C15 -21 24 -19 30 -16L33 -10L20 -6L10 -7Q6 -12 9 -17Z', DOG.pale) + p('M4 -32L9 -33L12 -19L8 -17Q4 -24 4 -32Z', DOG.pale) + ln('M-6 -6q3 1 5 4M-8 -11q3 0 5 3', 1, DOG.deep) }) +
    ln('M19 -8.4Q25 -8 30 -11', lw * 0.7) + p('M27.4 -18.6Q33 -19 33.6 -15.4Q32.6 -12 29.4 -13.4Q26.6 -15 27.4 -18.6Z', '#2a1a24', lw * 0.5) + c(29.6, -16.8, 0.9, '#fff') + dots([[21, -12], [24, -10.6], [22.6, -14.4]], 0.9, DOG.deep) +
    p('M-4 -28C-12 -30 -17 -22 -16 -13C-15 -7 -10 -8 -7 -14C-5 -18 -3 -23 -4 -28Z', DOG.deep, lw * 0.9) + ln('M-13 -20q0 5 1 8', 1.1, DOG.fur) +
    (eye === 'happy' ? ln('M6 -19Q9.4 -24 13 -19.4', lw * 0.9) : c(9.6, -20.4, 4.2, '#fffdf6', lw * 0.5) + c(9.6 + look[0] * 1.6, -20.4 + look[1] * 1.6, 2, INK) + c(9 + look[0] * 1.6, -21.2 + look[1] * 1.6, 0.7, '#fff')) + ln('M5.6 -27Q9.6 -29.4 13 -26.4', lw * 0.8);
}
/** The dog sitting, facing right, about 40 tall. `more` is worn round the neck. */
export function dogSit(a, { more = '', head = '', tail = '' } = {}) {
  return tail + a.solid('M-15 0C-23 -10 -16 -24 -8 -28C-3 -34 10 -34 12 -24C14 -16 14 -8 14 0Q0 4 -15 0Z', DOG.fur, { w: 2.2, sh: DOG.deep, hi: '#ffd08a', inside: p('M4 -34C16 -28 15 -12 12 2H5C8 -10 5 -22 -1 -28Z', DOG.pale) + p('M-14 -14C-9 -18 -3 -14 -3 -7C-3 -2 -6 1 -10 1', null, 1.7) + ln('M-13 -20l3 2M-15 -16l3 1.4', 1, DOG.deep) }) +
    p('M3 1V-12Q3 -15 6 -15Q9 -15 9 -12V1ZM10 1V-12Q10 -15 13 -15Q16 -14 15.6 -11L15 1Z', DOG.pale, 1.7) + p('M1 2Q1 -2 5 -2H10Q12 0 11 2ZM9.4 2Q9.6 -2 13 -2H17Q20 0 19 2ZM-18 2Q-18 -3 -11 -3Q-3 -3 -3 2Z', DOG.pale, 1.7) + ln('M5 0v1.6M8 0v1.6M13.6 0v1.6M16.4 0v1.6M-13 -.4v2M-9 -.4v2', 0.8) +
    p('M-7 -28Q3 -22 13 -29L13 -25Q3 -18 -8 -24Z', '#e4283f', 1.6) + dots([[-3, -24], [2, -23], [7, -24]], 1.6, '#ffe27a') + c(4, -19.6, 2.7, C.gold, 1.2) + ln('M4 -19.6v2.4', 0.9) + more + at(2, -28, 1, 0, head);
}
/** The dog in full flight to the right. */
export const dogLeap = (a, head) => {
  const leg = (d) => ln(d, 7.4) + ln(d, 4, DOG.pale);
  return ln('M-24 -9Q-36 -10 -40 -22', 7) + ln('M-24 -9Q-36 -10 -40 -22', 3.8, DOG.fur) + leg('M-18 -4Q-26 4 -38 4M10 -8Q20 0 30 -4') +
    a.solid('M-26 -10C-24 -20 -8 -22 4 -24C14 -28 24 -22 20 -12C16 -2 -2 -4 -10 0C-20 4 -28 0 -26 -10Z', DOG.fur, { w: 2.2, sh: DOG.deep, hi: '#ffd08a', inside: p('M22 -20C18 -6 2 -8 -8 -3L-6 3L22 -2Z', DOG.pale) + ln('M-16 -16l3 4M-10 -18l3 4', 1.2, DOG.deep) }) + leg('M-14 -2Q-20 9 -31 11M16 -8Q26 -6 35 -12') +
    p('M8 -26Q14 -18 21 -14L18 -11Q10 -15 5 -24Z', '#e4283f', 1.5) + at(16, -20, 1, -16, head);
};
/** Floodlight: lattice mast with its foot at 0,0 and a bank of lamps on top. */
export function floodlight(a, x, y, h, s, turn, halo) {
  const top = y - h, cols = 5, rows = 4, W = 20 * s, H = 15 * s;
  const lamps = list(cols * rows, (i) => [x + turn * 3 * s + ((i % cols) - 2) * W * 0.19, top - H * 0.36 + Math.floor(i / cols) * H * 0.25]);
  return p(`M${n(x - 3.4 * s)} ${y}L${n(x - 1.6 * s)} ${n(top + 4)}H${n(x + 1.6 * s)}L${n(x + 3.4 * s)} ${y}Z`, '#8fa4d8', 1.4 * s) + ln(times(Math.round(h / (7 * s)), (i) => { const u = y - i * 7 * s, w = 3.2 * s - (i * 7 * s * 1.7 * s) / h; return u - 7 * s > top ? `M${n(x - w)} ${n(u)}L${n(x + w)} ${n(u - 7 * s)}L${n(x - w)} ${n(u - 7 * s)}` : ''; }), 0.8 * s, '#2a3a80') +
    c(x + turn * 3 * s, top, 34 * s, halo) + p(`M${n(x + turn * 3 * s - W * 0.52)} ${n(top - H * 0.52)}H${n(x + turn * 3 * s + W * 0.52)}V${n(top + H * 0.54)}H${n(x + turn * 3 * s - W * 0.52)}Z`, '#33428f', 1.8 * s) + dots(lamps, 3.8 * s, INK) + dots(lamps, 3 * s, '#fffbe0');
}
