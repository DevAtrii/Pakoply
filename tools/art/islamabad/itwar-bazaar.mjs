// Itwar Bazaar: noon under the coloured tarps, eye to eye with the vegetables, in the middle of a serious negotiation.
import { Art, C, INK, at, bird, c, coarse, dark, dots, during, e, light, ln, mass, motion, mv, n, p, person, poly, r, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));

function picture(egg = false) {
  const a = new Art('islamabad-itwar-bazaar', 71);
  // --- the end of the lane, white with heat, and the hills behind it
  let back = r(0, 0, 240, 130, a.fade([[0, '#ffd36a'], [0.4, '#fff3c4'], [1, '#ffe2a0']])) + p('M-4 66L18 52L40 60L66 46L92 60L118 48L146 62L172 50L204 62L244 50V90H-4Z', '#9cc7a8') + p('M-4 78Q40 64 84 74T170 72T244 70V96H-4Z', '#74b184');
  // far stalls and far heads
  const far = [[8, '#e58a5a'], [44, '#5aa0c8'], [80, '#e8b84a'], [116, '#d86a8a'], [152, '#5ab88a'], [188, '#c88ad0'], [222, '#e58a5a']];
  back += far.map(([x, col]) => p(`M${x - 20} 74L${x - 14} 64H${x + 14}L${x + 20} 74Z`, col, 1, '#7a4a3a') + ln(`M${x - 18} 74V98M${x + 18} 74V98`, 1.2, '#7a4a3a') + ln(`M${x - 8} 64l-2 10M${x} 64v10M${x + 8} 64l2 10`, 0.7, light(col, 0.5))).join('');
  const walker = (x, y, col, skin, wrap) => p(`M${x - 5} ${y + 16}q-1 -11 5 -11t5 11Z`, col, 0.9, '#5a3428') + (wrap ? p(`M${x - 4.4} ${y + 6}q-1.6 -10 4.4 -10t4.4 10q-4.4 2 -8.8 0Z`, wrap, 0.9, '#5a3428') : '') + c(x, y, 3, skin, wrap ? 0 : 0.9, '#5a3428') + (wrap ? '' : p(`M${x - 3} ${y - 0.4}a3 3 0 0 1 6 0q-3 -1.6 -6 0Z`, '#3a2018')) + dots([[x - 1, y + 0.4], [x + 1.2, y + 0.4]], 0.8, INK);
  back += list(24, (i) => walker(4 + i * 10.2 + a.between(-2, 2), 84 + (i % 3) * 4, ['#fff', '#e5709a', '#7fb0e0', '#f0c050', '#80c8a0', '#d09060'][i % 6], C.skin[(i * 7) % 5], [null, '#ffe0f0', null, '#ffd070', null, null, '#c8f0e0'][i % 7])).join('') + p('M-2 104H242V182H-2Z', '#e8bd78') + p('M-2 128H242V182H-2Z', '#8a5a34');

  // --- tarps: no two alike, none of them waterproof
  const tarp = (d, col, inside) => a.solid(d, col, { w: 2, sh: dark(col, 0.3), hi: light(col, 0.5), dy: -5, dx: 0, inside });
  let roof = tarp('M-6 -6H98L84 40Q58 30 40 42Q18 36 -6 50Z', '#f0483a', ln('M8 -6L4 48M26 -6L22 42M44 -6L40 42M62 -6L56 38M80 -6L72 38', 6, '#ffcf4a'));
  roof += tarp('M84 -6H176L168 34Q144 24 126 36Q104 26 84 40Z', '#2f8fd8', p('M100 6h16v12h-16Z', '#ff8ac0', 1) + ln('M102 8h12v8h-12Z', 0.8, '#fff', { 'stroke-dasharray': '1.6 1.4' }) + p('M142 14l12 -3l3 10l-12 3Z', C.gold, 1) + ln('M144 15.4l9 -2.2l2 7l-9 2.2Z', 0.8, '#fff', { 'stroke-dasharray': '1.6 1.4' }) + ln('M86 24Q126 14 170 22', 0.8, '#1c5f9a'));
  roof += tarp('M168 -6H246V46Q226 32 206 42Q186 28 166 36Z', '#24a865', ln('M172 4H244M170 14H244M169 24H244M168 34H244', 2.4, '#ffe27a') + p('M212 6h14v11h-14Z', '#fff3da', 1) + ln('M214 8h10v7h-10Z', 0.8, C.red, { 'stroke-dasharray': '1.6 1.4' }));
  const poly2 = (x, y) => p(`M${x - 5} ${y - 3}l4 1.6l2 -4l2.4 4l4 -.6l-2.4 4l2 3.4l-4.6 -1l-3 2.6l-.6 -4Z`, '#fffbe0') + c(x, y, 9, a.glow([[0, '#fffbe0', 0.9], [1, '#fffbe0', 0]]));
  // the holes, and the noon that comes through them
  const beams = [[34, 24, 16], [118, 26, 12], [196, 22, 14]].map(([x, y, w], i) => p(`M${x - 2} ${y}L${x + 2} ${y}L${x + w + 8} 132H${x - w + 8}Z`, '#fffbe0', 0, INK, { opacity: 0.26 }) + poly2(x, y)).join('');
  const poles = ln('M88 -4V106M166 -4V104', 5) + ln('M88 -4V106M166 -4V104', 2.8, '#c98a45') + ln('M86 20h4M86 48h4M86 76h4M164 18h4M164 46h4M164 74h4', 0.9, '#7a4a22');
  // ropes and what hangs on them
  const banana = a.stamp(p('M-1 0C-7 4 -9 12 -6 18C-4 14 0 8 1.6 2Z', '#ffd83a', 1) + p('M0 0C-3 6 -3 14 0 20C3 14 4 6 2 0Z', '#ffc51a', 1) + p('M1 0C6 4 9 11 7 18C4 14 1 8 0 2Z', '#ffd83a', 1) + ln('M.6 1V-5', 2, '#5a7a2a'));
  const hang = ln('M88 44Q126 56 166 42', 1.4) + banana(104, 53, 0.92, -4) + banana(120, 55.6, 1, 3) + banana(136, 54, 0.9, 6) + list(3, (i) => at(149 + i * 6, 52 - i * 2, 1, 0, ln('M0 -4V0', 0.8) + p('M0 0q3.4 3 2.4 8l-2.4 5l-2.4 -5q-1 -5 2.4 -8Z', C.red, 0.9) + ln('M-.6 2v5', 0.7, '#ffb0a0'))).join('');

  // --- vegetables
  const v = {
    tomato: a.stamp(c(0, 0, 6.4, '#ef3b2c', 1.5) + p('M-5 3.4A6.4 6.4 0 0 0 6 2Q0 6 -5 3.4Z', '#a81f2e') + ln('M-3.6 -2.4q1.4 -2 3 -2', 1.3, '#ffc0a8') + p('M0 -4L-3 -6.4L-.6 -6L0 -8L1 -6L3.4 -6.2Z', '#2f9a4a', 0.8)),
    aubergine: a.stamp(p('M-3 -9C3 -10 5 -4 7 2C9 10 2 14 -4 11C-10 8 -8 -2 -3 -9Z', '#5b2a86', 1.6) + p('M4 -4Q9 6 4 11Q0 13 -4 11Q6 8 4 -4Z', '#351657') + ln('M-4.6 -2Q-7 4 -4 8', 1.4, '#c79ae8') + p('M-5 -7Q-2 -12 2 -9L3 -5L0 -7L-2 -4Z', '#3a9a4a', 1) + ln('M-1 -10l1 -3', 2, '#3a9a4a')),
    carrot: a.stamp(p('M-4 -7C0 -9.4 4 -8.6 4.4 -6C4 2 1 10 -1 15C-3.6 8 -6 -1 -4 -7Z', '#ff7a2a', 1.4) + ln('M-3 -3h3.6M-1 1.6h3M-2.6 5.4h2.6', 0.8, '#b8400f') + ln('M0 -8L-4 -14M0 -8V-15.4M0 -8L4 -14', 1.8, '#2f9a4a')),
    gobi: a.stamp(p(tufts([[-9, 3], [-11, -4], [-5, -9], [5, -9], [11, -4], [9, 3], [0, 7]], 6, 2), '#4fae52', 1.4) + p(tufts([[-6, 0], [-7, -5], [0, -8], [7, -5], [6, 0], [0, 3]], 3.4, 1.4), '#fff6d8', 1.1) + ln('M-4 -4q1.4 -1.6 2.6 0M0 -5.6q1.4 -1.6 2.6 0M1 -1.6q1.4 -1.6 2.6 0M-3.4 -.4q1.4 -1.4 2.4 0', 0.7, '#c9a868') + ln('M-9 0L-5 4M9 0L5 4', 0.7, '#c8f0a0')),
    onion: a.stamp(p('M0 -8C2 -4 7 -4 7 1C7 6 3 7 0 7C-3 7 -7 6 -7 1C-7 -4 -2 -4 0 -8Z', '#c04a7a', 1.4) + ln('M-2 -4Q-5 1 -2 6M1.6 -4Q5 1 2 6', 0.8, '#f0a8c0') + p('M4 -2Q8 3 3 6.6Q6 2 4 -2Z', '#7a1f4a')),
    lemon: a.stamp(p('M-6 0C-4 -5 4 -5 5.4 -1L8 0L5.4 1.4C3 5.4 -4 5 -6 0Z', '#ffe23a', 1.3) + ln('M-3 -1.6q2 -1.6 4 -1.4', 1, '#fffbd0')),
    chilli: a.stamp(p('M-7 -2C-2 1 3 1 8 -4C6 4 -3 6 -7 2Z', '#2fb04f', 1.1) + ln('M-7 0l-3 -2', 1.6, '#1d6a34') + ln('M-3 1.6q4 1 7 -2', 0.7, '#c8f0a0')),
    dhania: a.stamp(ln('M-2 8L-5 -4M0 8V-6M2 8L5 -4', 1.6, '#2a7a3a') + p(tufts([[-8, 0], [-10, -7], [-4, -13], [4, -13], [10, -7], [8, 0], [0, 2]], 3.6, 2.2), '#36b052', 1.4) + ln('M-6 -5l2 -2l2 2M0 -8l2 -2l2 2M2 -3l2 -2l2 2M-4 -10l2 -1', 0.9, '#a8ea8a') + p('M-3.4 3h6.8v2.6h-6.8Z', C.red, 0.8)),
  };
  // --- the front of the stall: baskets with rims, heaped until physics objects
  const heap = (kind, rows, dx, dy, x, y, s, wob = 14) => rows.map((count, j) => list(count, (i) => v[kind](x + (i - (count - 1) / 2) * dx, y - j * dy, s, a.between(-wob, wob))).join('')).join('');
  const basket = (x, y, w, h) => a.solid(`M${x - w} ${y}H${x + w}L${x + w - 6} ${y + h}H${x - w + 6}Z`, '#c98a45', { w: 2.4, sh: '#8a4f28', hi: '#f0c080', inside: ln(times(4, (i) => `M${x - w} ${y + 6 + i * 8}H${x + w}`), 1, '#8a4f28') + ln(times(Math.floor(w / 4), (i) => `M${n(x - w + 5 + i * 8)} ${y + (i % 2) * 8}v7m0 9v7`), 2, '#f0c080') }) + p(`M${x - w - 2} ${y - 2}H${x + w + 2}V${y + 4}H${x - w - 2}Z`, '#e0a55c', 2);
  let front = '';
  front += heap('tomato', [5, 5, 4, 3, 2], 10.6, 8.4, 34, 146, 0.96) + basket(34, 150, 32, 40);
  front += heap('gobi', [3, 2], 18, 12, 90, 146, 1.1, 8) + basket(90, 150, 27, 40);
  front += heap('carrot', [6, 5], 8, 9, 142, 141, 1, 26) + basket(142, 150, 24, 40);
  front += heap('onion', [5, 5, 4, 3], 11, 8.6, 196, 146, 1) + basket(196, 150, 30, 40) + heap('lemon', [2, 1], 11, 7, 236, 148, 1);
  // the aubergine who runs this place
  const boss = at(116, 134, 1.25, 8, v.aubergine(0, 0, 1) + p('M-6.4 -1h5.6l-.6 3.4h-4ZM.4 -1H6l-1 3.4H1Z', INK) + ln('M-7 -1.2h13', 1.2) + p('M-5.6 6Q-3 3.6 -.4 5.2Q2.4 3.6 5 6Q2 8.4 -.4 6.8Q-3 8.4 -5.6 6Z', INK));
  front += boss;

  // --- the seller on his platform
  const bench = p('M118 104H232V122H118Z', '#a35a2a', 2.2) + ln('M118 109H232M118 115H232', 0.8, '#6d3b1a') + p('M122 100H228L232 106H118Z', '#e5408b', 1.8) + ln('M126 103H226', 1.2, '#ffd0e4', { 'stroke-dasharray': '3 2.4' });
  const pan = (x, y, inner) => ln(`M${x} ${y - 17}L${x - 10} ${y}M${x} ${y - 17}L${x + 10} ${y}M${x} ${y - 17}V${y - 2}`, 0.9) + inner + p(`M${x - 12} ${y}H${x + 12}Q${x + 9} ${y + 6} ${x} ${y + 6}T${x - 12} ${y}Z`, C.gold, 1.7) + ln(`M${x - 8} ${y + 2}h7`, 1, '#fff3b0');
  const parrot = (x, y) => at(x, y, 1, 0, p('M-3 0C-6 -6 -4 -14 2 -14C7 -14 8 -9 6 -5L10 6L4 1Z', '#39b54a', 1.5) + p('M2 -7Q6 -4 8 3L3 0Z', '#1d7f3a', 0.8) + p('M-3 -11Q-7 -10 -5 -6Q-3 -7 -2 -9Z', C.red, 0.9) + dots([[0, -10.4]], 2.6, '#fff') + dots([[-0.4, -10.4]], 1.4, INK) + ln('M-1 -6q3 1.6 5 0', 1.2, C.red) + p('M-9 -1h7v5h-7Z', '#5a6070', 1.2));
  const scales = at(157, 46, 1, 4, ln('M-20 4H20', 3.4) + ln('M-20 4H20', 1.4, C.gold) + ln('M0 -4V8', 2.6) + p('M-2 8h4l-2 5Z', C.red, 0.9)) + pan(137, 66, v.tomato(132, 61, 0.72, 0) + v.tomato(141, 61, 0.72, 20) + v.tomato(137, 55, 0.72, -10)) + pan(177, 70, parrot(178, 70));
  const seller = person(a, { x: 198, y: 111, s: 1, line: 3, feet: 'sit', cloth: '#fff3da', legs: '#f0d8a8', vest: '#8a4a22', belly: 1, hat: 'pagri', hatColor: '#ff8a2a', stache: 'handlebar', skin: C.skin[1], turn: -0.55, eyes: 'narrow', mouth: 'flat', brow: -2.6, ...(egg && { cls: 'iz', moods: [{ eyes: 'wide', mouth: 'shout', brow: 2, look: [-1.4, 0] }, { eyes: 'shut', mouth: 'sad', brow: 3, tilt: 8 }] }), arms: { l: [-40, -82, 'fist'], r: [26, -52, 'open', { turnHand: 20 }] } });

  // --- the buyer, forty years undefeated
  const bunch = v.dhania(-1, 1, 1.02, 6);
  const bag = at(-20, -40, 1, 0, ln('M-7 0Q0 -20 7 0', 2) + p('M-11 0H11L9 16H-9Z', '#5a2a8a', 2.2) + p('M-11 0H11L6 8H-6Z', '#7a45b0', 1.2) + c(0, 7.6, 2.4, C.gold, 1));
  const aunty = person(a, { x: 74, y: 152, s: 1.18, line: 3.4, lady: 1, dupatta: '#e5408b', cloth: '#1fa0a8', print: a.pattern(12, 12, c(3, 3, 1.5, '#ffe27a') + p('M9 7q2 1.8 0 3.6q-2 -1.8 0 -3.6Z', '#fff')), belly: 1, skin: C.skin[2], turn: 0.6, glasses: 'clear', rim: '#e4382b', eyes: 'narrow', mouth: 'smirk', brow: 2.6, ...(egg && { cls: 'ia', moods: [{ eyes: 'shut', mouth: 'smirk', brow: 2 }, { eyes: 'open', look: [-1.6, 0], mouth: 'grin', brow: 3 }] }), arms: { l: [-24, -42, 'fist', { bangles: [C.gold, C.red, C.gold] }], r: [28, -66, 'fist', { bangles: [C.gold, C.red, C.gold, C.green], over: at(31, -74, 1, 0, bunch) }] } });
  // her son carries the results
  const sack = (x, y, col, top) => ln(`M${x - 4} ${y}q4 -12 8 0`, 1.4) + p(`M${x - 7} ${y}H${x + 7}L${x + 6} ${y + 15}H${x - 6}Z`, col, 1.8) + p(`M${x + 3} ${y + 1}H${x + 7}L${x + 6} ${y + 14}H${x + 2}Z`, dark(col, 0.25)) + top;
  const son = person(a, { x: 26, y: 140, s: 0.86, line: 2.6, cloth: '#7fb4ec', legs: '#3a4a7a', skin: C.skin[2], hair: 'curly', turn: 0.4, eyes: 'narrow', mouth: 'sad', brow: 3, tilt: 8, ...(egg && { cls: 'is' }), arms: { l: [-20, -36, 'fist'], r: [20, -36, 'fist'] } }) + at(26, 140, 0.86, 0, p('M-16 -99Q0 -108 16 -99L13 -90Q0 -95 -13 -90Z', '#4fae52', 2.2) + at(0, -103, 1.1, 0, v.gobi(0, -2, 1.1, 0))) + sack(9, 107, C.red, v.carrot(5, 104, 0.6, -20) + v.carrot(12, 104, 0.6, 16)) + sack(44, 107, C.gold, v.aubergine(44, 103, 0.7, 30));
  return { a, v, back, roof, beams, poles, hang, front, bench, scales, seller, aunty, bag: at(74, 152, 1.18, 0, bag), son, parrot };
}

export function painting() {
  const q = picture();
  q.a.save(q.back + q.hang + q.poles + q.roof + q.beams + q.bench + q.seller + q.scales + q.son + q.aunty + q.bag + q.front);
}

/** The joke: the oldest move in the bazaar. Walk away. Slowly. */
export function joke() {
  const q = picture(true), { v, a } = q, T = 2600, GO = 640;
  const walk = (from, to, x0, x1, steps, sx) => list(steps + 1, (i) => [from + ((to - from) * i) / steps, mv(x0 + ((x1 - x0) * i) / steps, i % 2 ? -5 : 0, i % 2 ? 4 : -4, [sx, 1])]);
  const trip = (delay, far) => [[0, mv()], [GO + delay, mv()], ...walk(GO + delay + 6, 1180 + delay, 0, far, 4, -1), [1190 + delay, mv(far)], ...walk(1440, 1740, far, 0, 3, 1), [T, mv()]];
  const rows = [
    [[6, 146], [26, 150], [48, 148], [72, 150], [96, 148], [118, 151], [138, 153]],
    [[-2, 128], [18, 130], [38, 131], [60, 130], [84, 131], [106, 133], [124, 137]],
    [[8, 112], [28, 114], [50, 113], [73, 114], [95, 116], [112, 120]],
    [[16, 97], [36, 97], [58, 98], [80, 99], [98, 103]],
  ].map((row) => row.map(([x, y]) => v.dhania(x, y, a.between(1.5, 1.75), a.between(-24, 24))).join(''));
  const tear = (x, y) => p(`M${x} ${y - 4}Q${x + 3.4} ${y + 1} ${x} ${y + 3}Q${x - 3.4} ${y + 1} ${x} ${y - 4}Z`, '#9fe0ff', 1.2);
  const land = (i) => [[0, 'opacity:0;' + mv(0, -170)], [1760 + i * 110, 'opacity:0;' + mv(0, -170)], [1766 + i * 110, 'opacity:1;' + mv(0, -170)], [1930 + i * 110, 'opacity:1;' + mv(0, 6)], [1990 + i * 110, 'opacity:1;' + mv(0, -2)], [2050 + i * 110, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]];
  const css = motion(T, {
    igo: { origin: [74, 150], stops: trip(0, -150) },
    ison: { origin: [26, 140], stops: trip(-60, -90) },
    iah: { stops: during(0, 440) },
    iah1: { stops: during(440, 1430) },
    iah2: { stops: during(1430) },
    iar: { origin: [12.5, -57], stops: [[0, mv()], [130, mv(0, 0, -9)], [260, mv(0, 0, 3)], [390, mv(0, 0, -6)], [500, mv()], [T, mv()]] },
    ish: { origin: [0, -70], stops: [[0, mv()], [2000, mv()], [2100, mv(0, 0, 10)], [T, mv(0, 0, 4)]] },
    izh: { origin: [0, -50], stops: [[0, 'opacity:1;' + mv()], [200, 'opacity:1;' + mv(-3, 0, -6)], [320, 'opacity:1;' + mv(3, 0, 6)], [440, 'opacity:1;' + mv(-3, 0, -6)], [560, 'opacity:1;' + mv()], [980, 'opacity:1;' + mv()], [986, 'opacity:0;' + mv()], [T, 'opacity:0;' + mv()]] },
    izh1: { stops: during(986, 2060) },
    izh2: { stops: during(2060) },
    izr: { origin: [12.5, -35], stops: [[0, mv()], [980, mv()], [1060, mv(0, 0, -58)], [1160, mv(0, 0, -30)], [1260, mv(0, 0, -58)], [1360, mv(0, 0, -30)], [1460, mv(0, 0, -50)], [2060, mv(0, 0, -50)], [2200, mv(0, 0, 26)], [T, mv(0, 0, 26)]] },
    izb: { origin: [157, 46], stops: [[0, mv()], [980, mv()], [1050, mv(0, -3, -10)], [1180, mv(0, 0, 9)], [1310, mv(0, -2, -7)], [1440, mv()], [T, mv()]] },
    ir0: { stops: land(0) }, ir1: { stops: land(1) }, ir2: { stops: land(2) }, ir3: { stops: land(3) },
    ihat: { stops: land(4) },
    itear: { stops: [[0, 'opacity:0'], [2150, 'opacity:0'], [2160, 'opacity:1;' + mv(0, -3)], [T, 'opacity:1;' + mv(0, 5)]] },
  });
  a.joke(q.back + q.hang + q.poles + q.roof + q.beams + q.bench + q.seller + `<g class="itear">${tear(190, 60)}${tear(206, 61)}</g><g class="izb">${q.scales}</g><g class="ison">${q.son}</g><g class="igo">${q.aunty}${q.bag}</g>` +
    [3, 2, 1, 0].map((i) => `<g class="ir${i}">${rows[i]}</g>`).join('') + `<g class="ihat">${v.dhania(68, 33, 1.5, -10)}</g>` + q.front, css);
}
