// Twelve Multan places. Run: node tools/art/multan.mjs [part of a name]
import { Art, C, INK, at, c, coarse, curve, dark, dots, during, e, girth, hoop, light, ln, mix, motion, mv, n, p, person, r, times, turned } from './kit-b.mjs';

const wanted = process.argv[2] ?? '';
const TAU = Math.PI * 2;
const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
// the potters' colours
const K = { white: '#f8f9ef', milk: '#dfeaf2', shade: '#8fb0d8', cobalt: '#1f4fc4', deep: '#132f82', turq: '#19aac6', pale: '#8fdbe6', leaf: '#2ba386' };

/** Kashi flower with round petals, 20 wide at size 1. Drawn once for each number of petals, stamped in any two colours. */
const bloom = (a, petals, one, two, x = 0, y = 0, size = 1, rot = 0) => {
  a.blooms ??= {};
  a.blooms[petals] ??= a.def((id) => {
    const ring = (rad, wide, off = 0) => list(petals, (i) => { const t = ((i + off) * TAU) / petals; const [q, w] = [Math.cos(t), Math.sin(t)]; const at1 = (m, k) => `${n(q * rad * m - w * wide * k)} ${n(w * rad * m + q * wide * k)}`; return `M0 0C${at1(0.5, 1)} ${at1(1.1, 1)} ${at1(1, 0)}C${at1(1.1, -1)} ${at1(0.5, -1)} 0 0Z`; }).join('');
    return `<g id="${id}">${coarse(p(ring(20, 6.8), '', 1.8) + p(ring(12.8, 4, 0.5), 'currentColor', 0.9) + c(0, 0, 5.2, K.white, 1.4) + dots(list(petals, (i) => { const t = (i * TAU) / petals; return [Math.cos(t) * 15.4, Math.sin(t) * 15.4]; }), 2, K.white) + c(0, 0, 2, ''))}</g>`;
  });
  const [sx, sy] = (Array.isArray(size) ? size : [size, size]).map((v) => Math.round(v * 500) / 1000);
  return `<use href="#${a.blooms[petals]}" fill="${one}" color="${two}" transform="translate(${n(x)} ${n(y)})${rot ? `rotate(${n(rot)})` : ''}scale(${sx === sy ? sx : `${sx} ${sy}`})"/>`;
};
const sprig = (a, one, x = 0, y = 0, size = 1, rot = 0) => {
  a.sprig ??= a.def((id) => `<g id="${id}">${coarse(p('M0 0C-6 -10 -18 -10 -22 -2C-16 2 -8 4 0 0ZM0 0C4 -12 16 -16 22 -10C18 -2 10 2 0 0ZM0 0C-2 8 4 16 12 16C14 8 8 2 0 0Z', '', 1.6) + ln('M0 0Q-10 -6 -18 -3M0 0Q10 -8 18 -9M0 0Q6 6 10 13', 1, K.white))}</g>`);
  const [sx, sy] = (Array.isArray(size) ? size : [size, size]).map((v) => Math.round(v * 500) / 1000);
  return `<use href="#${a.sprig}" fill="${one}" transform="translate(${n(x)} ${n(y)})${rot ? `rotate(${n(rot)})` : ''}scale(${sx === sy ? sx : `${sx} ${sy}`})"/>`;
};
/** Five ways to paint a plate, radius 20. */
const plates = [
  (a) => c(0, 0, 20, K.white, 1.8) + c(0, 0, 17.6, null, 2.6, K.cobalt, { 'stroke-dasharray': '3.4 2.1' }) + c(0, 0, 14.4, K.pale, 0.8) + bloom(a, 8, K.cobalt, K.turq, 0, 0, 1.3),
  (a) => c(0, 0, 20, K.turq, 1.8) + p(times(12, (i) => { const t = (i * TAU) / 12; return `M${n(Math.cos(t - 0.2) * 12)} ${n(Math.sin(t - 0.2) * 12)}L${n(Math.cos(t) * 18.6)} ${n(Math.sin(t) * 18.6)}L${n(Math.cos(t + 0.2) * 12)} ${n(Math.sin(t + 0.2) * 12)}Z`; }), K.white, 0.6) + c(0, 0, 11.4, K.deep, 0.8) + bloom(a, 6, K.white, K.turq, 0, 0, 0.95),
  (a) => c(0, 0, 20, K.white, 1.8) + c(0, 0, 18, null, 1.6, K.turq) + times(6, (i) => bloom(a, 6, K.cobalt, K.pale, Math.cos((i * TAU) / 6) * 12.2, Math.sin((i * TAU) / 6) * 12.2, 0.44, i * 60)) + c(0, 0, 6, K.cobalt, 0.8) + dots(list(6, (i) => [Math.cos((i * TAU) / 6) * 3.8, Math.sin((i * TAU) / 6) * 3.8]), 1.6, K.white),
  () => c(0, 0, 20, K.cobalt, 1.8) + c(0, 0, 16.4, K.white, 0.9) + p('M-9 3C-4 -7 6 -7 10 0L15 -5V6L10 1C6 8 -4 8 -9 3Z', K.turq, 1) + ln('M-2 -4q3 4 0 9M2 -4q3 4 0 8M6 -3q2 3 0 6', 0.7, K.deep) + c(-5, 1, 1.2, INK) + ln('M-12 10q3 -3 6 0t6 0t6 0M-9 -10q3 -3 6 0t6 0t6 0', 1.2, K.cobalt) + dots(list(16, (i) => [Math.cos((i * TAU) / 16) * 18.2, Math.sin((i * TAU) / 16) * 18.2]), 1.7, K.white),
];
/** Camel-skin lamp: painted hide glowing from inside, hanging from 0,0. */
const SHAPES = { globe: [[-34, 6], [-30, 9], [-26, 15], [-17, 20], [-8, 17], [-2, 10], [0, 8]], pear: [[-46, 6], [-40, 7], [-34, 8], [-24, 16], [-13, 21], [-4, 15], [0, 9]], urn: [[-42, 12], [-39, 9], [-34, 8], [-28, 15], [-18, 19], [-8, 13], [-3, 8], [0, 11]] };
function lamp(a, kind, one, two, cord) {
  const shape = SHAPES[kind], h = -shape[0][0], fire = a.glow([[0, '#fff7c2'], [0.45, one], [1, mix(one, '#8a1f1a', 0.55)]], { cy: 0.55, r: 0.62 });
  const mid = shape.reduce((q, s) => (s[1] > q[1] ? s : q))[0];
  const body = turned(shape);
  const belt = (y, col, w) => ln(hoop(shape, y, 0.16), w, col);
  const w = girth(shape, mid);
  const flowers = [-0.95, 0, 0.95].map((t) => bloom(a, 6, two, '#fff0a8', Math.sin(t) * w * 0.82, mid + 2.4, [0.58 * Math.cos(t) + 0.06, 0.6])).join('') + [-0.5, 0.5].map((t) => sprig(a, '#2f7d46', Math.sin(t) * w * 0.82, mid + 3, [0.34, 0.4])).join('');
  return ln(`M0 ${-cord}V0`, 1.2) + at(0, h + 3, 1, 0, a.solid(body, one, { w: 1.9, sh: mix(one, '#5a1230', 0.5), dx: -2.4, inside: `<path d="${body}" fill="${fire}"/>` + belt(mid - 9.6, two, 1.8) + belt(mid - 7.6, '#fff0a8', 0.8) + belt(mid + 10, two, 1.8) + belt(mid + 12, '#fff0a8', 0.8) + flowers })) + p(`M-6 3.6Q0 -4 6 3.6Q0 5.6 -6 3.6Z`, '#8a5a22', 1.3) + ln(`M0 ${h + 5}v4M-3 ${h + 4.4}v3M3 ${h + 4.4}v3`, 1, two);
}

// ===== Hussain Agahi: a potter's shop at night, a wobbling stack, and one curious finger =====
function hussainAgahi(egg = false) {
  const a = new Art('multan-hussain-agahi', 21);
  // --- night over the bazaar roofs
  let sky = r(0, 0, 240, 30, a.fade([[0, '#101a52'], [1, '#5a2a86']])) + c(206, 7, 5, '#fff4c4') + c(204.6, 6, 1, '#e8cf94') + c(207.6, 8.6, 0.8, '#e8cf94') + dots([[14, 5], [36, 9], [58, 3], [81, 8], [103, 4], [131, 7], [152, 3], [176, 9], [226, 4], [234, 12]], 0.9, '#fff4c4');
  sky += p('M0 18V11H14V7H26V12H44V9H60V13H88V8H98V5H110V12H140V9H156V13H178V8H192V12H214V6H224V11H240V24H0Z', '#7a3a8f') + dots([[8, 14], [20, 10], [51, 12], [104, 9], [148, 12], [185, 11], [219, 9]], 1.8, '#ffc04a');

  // --- inside: shelves of blue pottery in the dim back of the shop
  let shop = r(0, 20, 240, 104, a.fade([[0, '#1b2f7a'], [0.5, '#24428f'], [1, '#17286b']]));
  shop += ln(times(9, (i) => `M${n(14 + i * 27)} 24V120`), 0.8, '#13225c') + ln(times(5, (i) => `M0 ${n(34 + i * 20)}H240`), 0.5, '#2f529f');
  const dish = plates.map((make) => a.stamp(coarse(make(a)) + p('M14 -14A20 20 0 0 1 -14 14A24 24 0 0 0 14 -14Z', K.deep, 0, INK, { opacity: 0.28 }) + ln('M-13 -10A17 17 0 0 1 -4 -16', 2, '#fff')));
  const jarShape = [[-30, 6], [-27, 5], [-22, 6], [-15, 12], [-8, 12], [-2, 7], [0, 8]], jugShape = [[-34, 7], [-31, 5], [-24, 5], [-17, 9], [-8, 13], [-2, 9], [0, 9]];
  const jar = (shape, one, two) => a.stamp(p(turned(shape), one, 1.7) + a.clip(turned(shape), p('M3 -40H20V4H3Q9 -14 3 -40Z', K.deep, 0, INK, { opacity: 0.3 }) + ln([-20, -5].map((y) => hoop(shape, y)).join(''), 2, two) + [-7, 4].map((x) => bloom(a, 6, two, K.pale, x, -11.6, 0.42)).join('')) + ln(`M${n(-girth(shape, -12) + 2.4)} -15q-.6 4 .4 8`, 1.6, '#fff'));
  const pots = [jar(jarShape, K.white, K.cobalt), jar(jugShape, K.turq, K.white), jar(jarShape, K.cobalt, K.white), jar(jugShape, K.white, K.turq)];
  const SHELVES = [50, 78, 106];
  let goods = '';
  SHELVES.forEach((y, row) => {
    const spots = [[38, 0], [57, 1], [75, 0], [93, 1], [131, 1], [148, 0], [167, 1], [185, 0], [204, 1], [222, 0], [18, 1]];
    spots.forEach(([x, kind], i) => {
      const k = (i * 3 + row * 5) % 4;
      goods += kind ? dish[k](x, y - 9.4, 0.47 + ((i + row) % 3) * 0.03) : pots[k](x, y - 0.6, 0.6 + ((i + row) % 2) * 0.08);
    });
    goods += p(`M-2 ${y}H242V${y + 4}H-2Z`, '#a35a2a', 1) + ln(`M-2 ${y + 1.4}H242`, 0.7, '#e8a05c') + ln(times(20, (i) => `M${i * 12.4} ${y + 4}q6.2 4.6 12.4 0`), 0.8, '#e8a05c');
  });
  // one plate broke last week and came back from the doctor
  goods += at(131, 68.6, 0.5, 0, ln('M-8 -17L-2 -6L-6 2L3 9L0 18', 2) + at(-3, -2, 1, 62, p('M-8 -3H8V3H-8Z', '#f3c79a', 1.4) + dots([[-2, -1], [2, -1], [-2, 1.4], [2, 1.4]], 1, '#b57a4a')));
  shop += goods + r(0, 20, 240, 104, '#0c1648', 0, INK, { opacity: 0.3 });
  // lamplight
  const warm = a.glow([[0, '#ffd37a', 0.75], [0.5, '#ff9a3c', 0.25], [1, '#ff9a3c', 0]]);
  shop += c(54, 50, 44, warm) + c(170, 44, 44, warm) + c(214, 52, 34, warm) + c(96, 38, 30, warm);

  // --- lamps under the awning
  const red = '#ff7a35', amber = '#ffb52e', green = '#7fc94a';
  const lamps = at(55, 31, 0.86, 0, lamp(a, 'pear', red, '#b3161f', 12)) + at(83, 28, 0.56, 0, lamp(a, 'globe', green, '#0f6a3c', 12)) + at(146, 28, 0.6, 0, lamp(a, 'urn', amber, '#c2410c', 12)) + at(211, 30, 0.86, 0, lamp(a, 'globe', amber, '#a3163f', 12));

  // --- awning with a mirrored edge
  const N = 13, wide = 244 / N;
  let awning = times(N, (i) => p(`M${n(-2 + i * wide)} 12H${n(-2 + (i + 1) * wide)}V25a${n(wide / 2)} 6 0 0 1 ${n(-wide)} 0Z`, i % 2 ? K.white : K.turq, 1.6)) + p('M-2 12H242V16H-2Z', '#0b3b66', 0, INK, { opacity: 0.35 }) + ln(times(N, (i) => `M${n(0.4 + i * wide)} 24.6a${n(wide / 2 - 2.4)} 4 0 0 0 ${n(wide - 4.8)} 0`), 0.9, C.gold) + ln(times(N, (i) => `M${n(3.4 + i * wide)} 16v6M${n(12.4 + i * wide)} 16v7`), 1, '#0b3b66', { opacity: 0.3 });
  awning += dots(list(N, (i) => [-2 + (i + 0.5) * wide, 26.6]), 3.4, INK) + dots(list(N, (i) => [-2 + (i + 0.5) * wide, 26.6]), 2.2, '#dff6ff') + p('M-2 9H242V13H-2Z', C.red, 1.6) + dots(list(25, (i) => [2 + i * 10, 11]), 2.2, C.gold);

  // --- carved posts with things hanging on them
  const post = (x) => p(`M${x} 14H${x + 13}V124H${x}Z`, '#9a4f22', 2.2) + p(`M${x + 9} 15H${x + 12}V123H${x + 9}Z`, '#5f2a1c') + times(7, (i) => p(`M${x + 6} ${26 + i * 14}l4 5l-4 5l-4 -5Z`, i % 2 ? K.turq : C.gold, 0.8) + dots([[x + 6, 31 + i * 14]], 1.4, '#fff3da')) + ln(`M${x + 1.6} 16V122`, 0.8, '#e8a05c');
  const garland = (x) => ln(`M${x} 26V74`, 0.7) + dots(list(12, (i) => [x + (i % 2) * 0.8, 28 + i * 4]), 5.4, INK) + dots(list(12, (i) => [x + (i % 2) * 0.8, 28 + i * 4]), 4.2, C.gold) + dots(list(12, (i) => [x - 0.6 + (i % 2) * 0.8, 27.4 + i * 4]), 1.8, '#ffe58a') + p(`M${x - 3} 75h6l-1 9l-2 -3l-2 3Z`, C.pink, 0.8);

  // --- the platform, faced with tiles
  const tile = a.pattern(20, 20, r(0, 0, 20, 20, K.white) + p('M10 1C13 6 14 7 19 10C14 13 13 14 10 19C7 14 6 13 1 10C6 7 7 6 10 1Z', K.cobalt, 0.7) + p('M10 5L15 10L10 15L5 10Z', K.turq, 0.5) + c(10, 10, 1.8, K.white) + p('M0 0H5Q4 4 0 5ZM20 0H15Q16 4 20 5ZM0 20H5Q4 16 0 15ZM20 20H15Q16 16 20 15Z', K.turq, 0.5) + ln('M0 0H20V20H0Z', 0.9, K.deep), { y: 6 });
  let bench = p('M-2 126H242V182H-2Z', tile, 2.4) + p('M-2 126H242V131H-2Z', K.deep, 0, INK, { opacity: 0.35 });
  bench += p('M-2 117H242V126H-2Z', '#fbf6e6', 2.6) + p('M-2 121.6Q20 124 40 121.6T82 121.6T124 121.6T166 121.6T208 121.6T242 121.6V126H-2Z', '#c9cfe0') + ln('M10 118.6q14 2 30 .4M88 119q18 2 34 0M140 119q10 1.6 24 .2', 0.7, '#a8b0cc');

  // --- the masterpiece
  const big = [[-86, 15], [-83, 14], [-79, 10], [-72, 9], [-66, 11], [-58, 22], [-48, 29.5], [-38, 31], [-26, 27], [-14, 18.5], [-7, 13.5], [-3, 13.5], [0, 16]];
  const D = turned(big, 5);
  const round = (t, y) => [Math.sin(t) * girth(big, y) * 0.96, y + Math.cos(t) * girth(big, y) * 0.16];
  let art = '';
  art += p(`${hoop(big, -83)}L${n(girth(big, -78))} -78${hoop(big, -78).replace(/^M/, 'M')}`, null) + ln(hoop(big, -81.5), 3.4, K.cobalt) + ln(hoop(big, -78), 1, K.turq);
  art += p(times(7, (i) => { const t = -1.2 + i * 0.4, [x, y] = round(t, -66), z = Math.cos(t); return `M${n(x - 2.6 * z)} ${n(y)}Q${n(x)} ${n(y - 13)} ${n(x + 2.6 * z)} ${n(y)}Z`; }), K.turq, 0.7) + ln(hoop(big, -65), 2, K.deep);
  art += p(times(9, (i) => { const t = -1.36 + i * 0.34, [x, y] = round(t, -60), [x2, y2] = round(t, -51), z = Math.cos(t) * 5; return `M${n(x - z * 0.7)} ${n(y)}L${n(x + z * 0.7)} ${n(y)}Q${n(x2 + z)} ${n(y2 - 3)} ${n(x2)} ${n(y2 + 1)}Q${n(x2 - z)} ${n(y2 - 3)} ${n(x - z * 0.7)} ${n(y)}Z`; }), K.cobalt, 0.8) + dots(list(9, (i) => { const [x, y] = round(-1.36 + i * 0.34, -57); return [x, y + 1]; }), 1.6, K.white);
  art += ln([-49.6, -22].map((y) => hoop(big, y)).join(''), 2.2, K.turq) + ln([-47.4, -24.2].map((y) => hoop(big, y)).join(''), 0.9, K.deep);
  const row = (t, y, s, draw, rot = 0) => { const [x, yy] = round(t, y); return draw(x, yy, [s * Math.cos(t), s], rot); };
  const wide1 = (...q) => bloom(a, 8, K.cobalt, K.turq, ...q), twig = (...q) => sprig(a, K.turq, ...q), small5 = (...q) => bloom(a, 6, K.turq, K.white, ...q);
  art += row(-0.98, -36, 1.02, wide1) + row(-0.08, -36, 1.12, wide1) + row(-0.56, -43, 0.62, twig) + row(-0.52, -29.6, 0.62, twig, 180) + row(0.36, -43.4, 0.6, twig) + row(-0.54, -36.4, 0.3, small5);
  // the last flower is still only drawn, not filled
  { const [x, y] = round(0.8, -36); art += at(x, y, [0.76, 1.05], 0, p(list(8, (i) => { const t = (i * TAU) / 8; return `M0 0C${n(Math.cos(t) * 5 - Math.sin(t) * 3.4)} ${n(Math.sin(t) * 5 + Math.cos(t) * 3.4)} ${n(Math.cos(t) * 11 - Math.sin(t) * 3.4)} ${n(Math.sin(t) * 11 + Math.cos(t) * 3.4)} ${n(Math.cos(t) * 10)} ${n(Math.sin(t) * 10)}`; }).join(''), null, 0.9, K.cobalt) + p('M0 0C-7 -2 -11 -4 -9.4 -7C-6 -9 -2 -4 0 0ZM0 0C-7 3 -10 6 -7 8.6C-3 9 -1 4 0 0Z', K.cobalt, 0.7) + c(0, 0, 2.6, K.white, 0.7, K.cobalt)); }
  art += p(times(11, (i) => { const t = -1.3 + i * 0.26, [x, y] = round(t, -20), z = Math.cos(t) * 3; const [x2, y2] = round(t, -11); return `M${n(x - z)} ${n(y)}L${n(x + z)} ${n(y)}L${n(x2)} ${n(y2)}Z`; }), K.cobalt, 0.6) + ln(hoop(big, -8), 2.4, K.turq) + ln(hoop(big, -2.4), 2.6, K.cobalt);
  const shine = p(curve([[-24, -50], [-28, -40], [-25, -27], [-20, -20], [-22, -30], [-23, -42]], true), '#ffffff', 0, INK, { opacity: 0.5 }) + ln('M-28.6 -46Q-31 -38 -27 -26', 2.4, '#ffb04a') + ln('M25 -52Q31 -40 24 -24', 2, '#7fe0ea', { opacity: 0.8 }) + p('M8 -90C16 -70 26 -60 22 -36C19 -18 8 -8 10 4H40V-90Z', K.deep, 0, INK, { opacity: 0.26 });
  const handle = (k) => ln(`M${k * 9} -74C${k * 24} -84 ${k * 30} -64 ${k * 21} -57`, 7.4) + ln(`M${k * 9} -74C${k * 24} -84 ${k * 30} -64 ${k * 21} -57`, 3.6, k < 0 ? K.turq : dark(K.turq, 0.3)) + dots([[k * 19, -76.6], [k * 24.6, -70]], 1.4, K.white);
  const vase = e(4, 1, 30, 5, '#5a6aa8', 0, INK, { opacity: 0.45 }) + handle(-1) + handle(1) + a.solid(D, K.white, { w: 3.8, sh: K.shade, dx: -4, dy: 0, inside: art + shine }) + e(0, -86, 13.4, 3.2, K.deep, 1.6) + ln('M-12 -85.4Q0 -81.6 12 -85.4', 0.9, K.pale);

  // --- the potter: paints with one eye on his flower and the other on the boy
  const print = a.pattern(9, 9, p('M0 0H9V9H0Z', '#1d3f9e') + p('M4.5 .8L8.2 4.5L4.5 8.2L.8 4.5Z', '#f7f3e4', 0.4) + c(4.5, 4.5, 1.7, C.red) + dots([[0, 0], [9, 0], [0, 9], [9, 9]], 2, K.turq));
  const brush = at(-37.5, -40, 1, 0, ln('M8 3.4L-9 -5', 3) + ln('M8 3.4L-7 -4', 1.5, '#e8a05c') + p('M-7 -5.8L-14 -7.6Q-11 -3 -8 -2.6Z', K.cobalt, 0.8));
  const sitter = person(a, { x: 178, y: 121, s: 0.93, line: 2.5, feet: 'sit', belly: 1, cloth: '#fff6df', legs: '#fff6df', skin: C.skin[1], turn: -0.62, look: [-1.5, 0.5], hat: 'pagri', hatColor: K.turq, stache: 'handlebar', eyes: 'open', brow: 1.6, mouth: 'tongue', ajrak: print, tilt: -6, ...(egg && { cls: 'hp', moods: [{ eyes: 'wide', mouth: 'shout', brow: 3, look: [-1.4, 0.4] }, { eyes: 'dizzy', mouth: 'flat', brow: -2 }] }), arms: { l: [-35, -61, 'fist'], r: [21, -34, 'fist'] } });
  const potter = egg ? sitter.replace('<g class="hpl">', `<g class="hpl">${brush}`) : sitter.replace(/<\/g>$/, `${brush}</g>`);
  const paints = at(148.6, 119, 0.8, 0, p('M-7 -8H7L5.6 0H-5.6Z', K.white, 1.8) + e(0, -8, 7, 2.2, K.cobalt, 1.4) + p('M-9 -8.6q-4 5 -1 9q3 -1 2 -6Z', K.cobalt, 1)) + at(157, 124.6, 0.7, 0, p('M-7 -7H7L5.6 0H-5.6Z', '#c9552f', 1.8) + e(0, -7, 7, 2.2, K.turq, 1.4) + ln('M2 -8L9 -20', 2.6) + ln('M2 -8L9 -20', 1.2, '#e8a05c'));

  // --- a stack that should not be touched
  const bowl = (y, w, col, two, tip) => at(tip, y, 1, tip * 1.6, p(`M${-w} -7H${w}Q${n(w * 0.8)} 0 ${n(w * 0.42)} 0H${n(-w * 0.42)}Q${n(-w * 0.8)} 0 ${-w} -7Z`, col, 1.8) + p(`M${n(w * 0.3)} -6.4H${w - 0.8}Q${n(w * 0.7)} -.6 ${n(w * 0.4)} -.7Z`, K.deep, 0, INK, { opacity: 0.28 }) + ln(`M${-w + 1.4} -4.6H${w - 1.4}`, 1.6, two) + dots(list(5, (i) => [(-w * 0.6) + (i * w * 1.2) / 4, -2.2]), 1.3, two));
  const pile = [[118, 10, K.white, K.cobalt, 0], [111.4, 9, K.turq, K.white, 1], [104.8, 9.6, K.cobalt, K.white, -0.6], [98.2, 8.2, K.white, K.turq, 1.4], [91.6, 8.8, K.turq, K.deep, -1.2], [85, 7.4, K.white, K.cobalt, 1.8]].map(([y, w, col, two, tip]) => at(76, 0, 1, 0, bowl(y, w, col, two, tip)));
  pile.push(at(78.6, 78.4, 0.9, 9, p('M-4 0V-6H4V0Q0 1.6 -4 0Z', K.cobalt, 1.6) + ln('M4 -5q4 0 3 3q-1 2 -3 1.4', 1.4) + ln('M-3 -3.4H3', 1.1, K.white)));

  // --- the finger, and the boy behind it
  const boy = person(a, { x: 44, y: 147, s: 0.66, line: 2.3, kid: 1, cloth: C.gold, legs: '#fff3da', hair: 'curly', turn: 0.62, look: [1.4, -0.3], eyes: 'wide', mouth: 'ooh', skin: C.skin[0], feet: [[-7, 0], [7, 0]], ...(egg && { cls: 'hb', moods: [{ eyes: 'open', mouth: 'smirk', look: [1.6, -1] }] }), arms: { l: [-17, -38, 'fist'], r: [33, -66, 'point', { turnHand: 4 }] } });
  const crate = p('M26 147H63V174H26Z', '#c98a45', 2.4) + p('M56 148H62V173H56Z', '#8a4f28') + ln('M26 156H63M26 165H63M32 147V174M57 147V174', 1.6, '#6d3b1a') + ln('M35 150H54M35 159.6H54M35 168.6H54', 0.9, '#f0c07a');

  // --- the cat sat too close to the paint
  const cat = at(214, 122, 0.82, 0, ln('M9 -4C20 -4 20 -16 14 -20', 6.4) + ln('M9 -4C20 -4 20 -16 14 -20', 3.6, K.white) + ln('M18 -10l-3 -1M17.6 -14l-3 0', 1.4, K.cobalt) + a.solid('M-9 0C-13 -10 -9 -18 -5 -20C-10 -23 -11 -29 -9.4 -36L-4 -31.6Q0 -33 4 -31.6L9.4 -36C11 -29 10 -23 5 -20C10 -17 13 -10 10 0Z', K.white, { w: 2.2, sh: K.shade, inside: bloom(a, 8, K.cobalt, K.turq, 1, -9, 0.62) + p('M-9 -33l4 1.6l-3 2.6ZM9 -33l-4 1.6l3 2.6Z', '#f3a0a0') + ln('M-2 -31v3M0 -31.6v3M2 -31v3', 1, K.cobalt) }) + ln('M-6.4 -25.4q2 1.6 4 0M2.4 -25.4q2 1.6 4 0', 1.4) + p('M-1.2 -23h2.4l-1.2 1.4Z', '#f0686a', 0.5) + ln('M0 -21.6q-1.6 1.6 -3 .4M0 -21.6q1.6 1.6 3 .4M-5 -22.4l-6 -.6M-5 -21.4l-5.6 1.4M5 -22.4l6 -.6M5 -21.4l5.6 1.4', 0.8));
  // khussas along the front, and somebody small has moved in
  const shoe = a.stamp(p('M-10 0C-11 -5 -8 -8 -5 -7C-1 -6 3 -3 8 -3C11 -3 12 -6 10 -8C14 -7 14 0 9 .6Z', C.red, 1.7) + ln('M-8 -5.4Q-3 -5 1 -2.4Q5 -1 9 -1.4', 1, C.gold) + dots([[-6, -2.4], [-2, -1.8], [2, -1]], 1.5, C.gold) + e(-6, -6.6, 3, 1.2, '#4a1626', 0.8));
  const mouse = at(88.4, 121, 0.86, 0, dots([[-3.8, -6], [3.8, -6]], 6, INK) + dots([[-3.8, -6], [3.8, -6]], 3.8, '#f3b8b8') + e(0, -1.4, 4.2, 4, '#c3bfd0', 1.2) + dots([[-1.6, -2.2], [1.6, -2.2]], 1.3, INK) + dots([[0, 0.2]], 1.4, C.pink) + ln('M-2 .6l-4 .6M2 .6l4 .6', 0.6));
  const front = mouse + shoe(93.4, 127.4, 0.82) + shoe(109, 127.4, 0.82) + shoe(126, 127.4, 0.82) + shoe(142, 127.4, [-0.82, 0.82]);

  return { a, back: sky + shop, lamps, frame: post(-4) + post(229) + garland(29) + garland(224) + awning, bench, vase: at(117, 119, 0.98, 0, vase), potter, paints, pile, boy, crate, cat, front };
}
if ('multan-hussain-agahi'.includes(wanted)) {
  const q = hussainAgahi();
  q.a.save(q.back + q.lamps + q.frame + q.bench + q.vase + q.cat + q.paints + q.potter + q.pile.join('') + q.front + q.crate + q.boy);
}
// The joke: he shouts at the boy not to touch anything, and knocks the pots over himself.
if ('multan-hussain-agahi-egg'.includes(wanted)) {
  const q = hussainAgahi(true), { a } = q;
  const T = 2600, HIT = 900;
  const bits = a.stamp(p('M-4 1L-2 -4L1 -2L0 2Z', K.white, 0.9) + ln('M-3 -1l3 1', 0.9, K.cobalt) + p('M4 2L5 -3L9 -1L7 3Z', K.turq, 0.9) + p('M-9 3L-8 -1L-5 2Z', K.cobalt, 0.9) + p('M0 5L3 3L5 6Z', K.white, 0.8));
  // where each thing starts (its middle), the top of its flight, and where it lands
  const flights = [
    [[76, 114], [80, 104], [[66, 122.4, 8], [66, 122.4, 8]]],
    [[77, 107], [40, 60], [[33, 104, -200], [31, 121, -196]]],
    [[75.4, 101], [110, 26], [[214.6, 91.6, 184], [214.6, 91.6, 180]]],
    [[77.4, 94], [130, 20], [[172.6, 47.4, 178], [172.4, 48.6, 174]]],
    [[74.8, 88], [96, 40], [[93, 116, 160], [90, 117.6, 180]]],
    [[77.8, 81], [60, 24], [[40.5, 74.6, 540], [40.5, 75.6, 532]]],
    [[79, 76], [72, 30], [[69.4, 88, 720], [70.6, 94.6, 742]]],
  ];
  const parts = {
    hvase: { origin: [102, 118], stops: [[0, mv()], [HIT - 60, mv()], [HIT + 60, mv(0, 0, -13)], [HIT + 260, mv(0, 0, 0)]] },
    hvase2: { origin: [132, 118], stops: [[0, mv()], [HIT + 260, mv()], [HIT + 420, mv(0, 0, 11)], [HIT + 620, mv()], [HIT + 720, mv(0, 0, 4)], [HIT + 820, mv()], [T, mv()]] },
    hpl: { origin: [-12.5, -35], stops: [[0, mv()], [470, mv()], [640, mv(0, 0, 62)], [780, mv(0, 0, 70)], [HIT - 40, mv(0, 0, -6)], [1300, mv(0, 0, 4)], [T, mv(0, 0, 4)]] },
    hpr: { origin: [12.5, -35], stops: [[0, mv()], [460, mv()], [620, mv(0, 0, -36)], [1500, mv(0, 0, -30)], [1760, mv()], [T, mv()]] },
    hp: { stops: [] },
    hph: { stops: during(0, 460) },
    hph1: { stops: during(460, 1760) },
    hph2: { stops: during(1760) },
    hbr: { origin: [12.5, -57], stops: [[0, mv()], [180, mv(1.6, 0)], [330, mv(-1, 0)], [470, mv(1.8, 0)], [560, mv()], [T, mv()]] },
    hbh: { stops: during(0, 2060) },
    hbh1: { stops: during(2060) },
    hwords: { origin: [150, 60], stops: [[0, 'opacity:0;' + mv(0, 0, 0, 0.3)], [500, 'opacity:0;' + mv(0, 0, 0, 0.3)], [600, 'opacity:1;' + mv(0, 0, 0, 1.15)], [680, 'opacity:1;' + mv()], [860, 'opacity:1;' + mv()], [930, 'opacity:0;' + mv()], [T, 'opacity:0;' + mv()]] },
    hbits: { stops: during(HIT + 560) },
    hcat: { stops: during(0, 1720) },
    hcat2: { stops: during(1720) },
    hmouse: { stops: [[0, mv()], [HIT, mv()], [HIT + 60, mv(0, -5)], [HIT + 160, mv(0, 5)], [1900, mv(0, 5)], [2100, mv()], [T, mv()]] },
  };
  delete parts.hp;
  const bowls = q.pile.map((bowl, i) => {
    const [[x, y], [px, py], [[x1, y1, r1], [x2, y2, r2]]] = flights[i], late = HIT + 40 + i * 12, land = 1560 + ((i * 3) % 5) * 60;
    parts[`hs${i}`] = { origin: [x, y], ease: 'linear', stops: [[0, mv()], [late, mv()], [(late + land) / 2 - 90, mv((px - x) * 0.86, py - y + 5, r1 * 0.44)], [(late + land) / 2 + 60, mv(px - x + (x1 - px) * 0.18, py - y, r1 * 0.6)], [land, mv(x1 - x, y1 - y, r1)], [land + 90, mv(x2 - x, y2 - y - (i ? 3 : 0), r2 + 6)], [land + 180, mv(x2 - x, y2 - y, r2)], [T, mv(x2 - x, y2 - y, r2)]] };
    return `<g class="hs${i}">${bowl}</g>`;
  });
  // stop hand in a shout bubble, no letters needed
  const words = `<g class="hwords">${p('M126 37C126 24 160 22 162 36C164 48 152 52 147 51L154 60L139 52C130 51 126 46 126 37Z', '#fff', 1.8)}${c(144, 37, 9.4, '#fff', 2.4, C.red)}${at(144, 41, 0.78, 0, p('M-5 2V-5Q-5 -7 -3.6 -7V-9.6Q-2 -11.4 -1 -9.6Q0 -11.8 1.4 -9.8Q3 -10.8 3.4 -8.6V-3L5 -5Q7 -5.6 6 -3L3 3Q-2 5 -5 2Z', '#e8b78a', 1.3) + ln('M-1 -9.6V-4M1.4 -9.8V-4', 0.7))}${ln('M137.6 30.6L150.6 43.6', 2.4, C.red)}</g>`;
  const cat2 = `<g class="hcat2">${at(214, 122, 0.82, 0, dots([[-4.4, -25], [4.4, -25]], 6.4, INK) + dots([[-4.4, -25], [4.4, -25]], 4.8, '#9fe06a') + ln('M-4.4 -26.6v3.2M4.4 -26.6v3.2', 1.5))}</g>`;
  const mess = `<g class="hbits">${[[58, 124, 0.7, 20], [84, 121, 0.8, 160], [106, 123, 0.62, 60], [146, 113, 0.7, 200], [196, 122, 0.8, 100], [23, 122, 0.7, 0]].map(([x, y, s, t]) => bits(x, y, s, t)).join('')}${ln('M163 74l4 3l4 -2l5 4l6 -3', 3, K.cobalt, { opacity: 0.9 })}</g>`;
  const [mouse, shoes] = [q.front.slice(0, q.front.indexOf('<use')), q.front.slice(q.front.indexOf('<use'))];
  a.joke(q.back + q.lamps + q.frame + q.bench + `<g class="hvase2"><g class="hvase">${q.vase}</g></g>` + q.cat + cat2 + q.paints + q.potter + words + mess + bowls.join('') + `<g class="hmouse">${mouse}</g>` + shoes + q.crate + q.boy, motion(T, parts));
}
