// Karachi Company: the rain has stopped, the wagon has stopped, and one man has come a long way for the wrong sea.
import { Art, C, INK, at, bird, c, cloud, coarse, dark, dots, during, e, light, limb, ln, mass, mix, motion, mv, n, p, person, poly, r, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));

function picture(egg = false) {
  const a = new Art('islamabad-karachi-company', 52);
  // --- wet sky: heavy clouds going one way, sun and a rainbow coming from the other
  let sky = r(0, 0, 240, 100, a.fade([[0, '#4a6c8f'], [0.5, '#8fbcc4'], [1, '#fbe9b8']]));
  sky += [[78, C.red], [74.4, '#ff9a2a'], [70.8, '#ffe03a'], [67.2, '#3fb86a'], [63.6, '#3a8ee0'], [60, '#8a5ad0']].map(([rad, col]) => ln(`M${n(150 - rad)} 98A${n(rad)} ${n(rad)} 0 0 1 ${n(150 + rad)} 98`, 3.8, col, { opacity: 0.72 })).join('');
  sky += cloud(a, 30, 15, 1.1, '#6f86a8', '#26304f') + cloud(a, 84, 8, 0.8, '#8ba0bc', '#2c3a5c') + cloud(a, 214, 14, 0.62, '#fff6e0', '#8a9ab8') + cloud(a, 168, 6, 0.5, '#c7d4e0', '#4a5c80');
  sky += ln(times(16, (i) => `M${6 + i * 5.6} ${26 + (i * 7) % 12}l-2 6`), 0.9, '#dff2f8', { opacity: 0.7 });

  sky += p('M-4 76L12 62L30 70L48 56L66 68L84 58L104 70L124 60V126H-4Z', '#6f9fa8', 1) + p('M-4 92Q30 76 60 88T124 84V126H-4Z', '#3f8a62', 1) + ln(times(9, (i) => `M${74 + i * 5} ${96 - (i % 3) * 2}q1.6 -7 3.4 0`), 2, '#8fd07a');

  // --- the markaz: two floors of arcade, everything for sale under one roof
  const W = '#f2dcb0', WS = '#c79a78';
  let block = p('M116 30H242V128H116Z', W, 2) + p('M116 30H242V36H116Z', '#fff3d0', 1.6) + p('M116 62H242V68H116Z', '#fff3d0', 1.6) + ln('M116 34H242M116 66H242', 0.7, WS);
  const win = (x, k) => p(`M${x} 41H${x + 15}V60H${x}Z`, '#37658a', 1.4) + p(`M${x + 1} 42H${x + 6}L${x + 2} 59H${x + 1}Z`, '#a8dcec', 0, INK, { opacity: 0.7 }) + ln(`M${x + 7.5} 41V60M${x} 50H${x + 15}`, 0.8, '#fff3d0') + (k ? p(`M${x - 1} 56h17v5h-17Z`, '#8a4f28', 1) + dots(list(4, (i) => [x + 1.6 + i * 4, 55]), 4, '#3f9f4a') + dots(list(4, (i) => [x + 1.6 + i * 4, 54]), 1.6, [C.pink, C.gold][k % 2]) : p(`M${x + 2} 51h11v8h-11Z`, '#c9d0d8', 1.1) + ln(`M${x + 4} 53h7M${x + 4} 55h7M${x + 4} 57h7`, 0.7, '#6a7680'));
  block += [120, 142, 164, 186, 208, 228].map((x, i) => win(x, i % 2 ? i : 0)).join('');
  // damp streaks where the rain ran down
  block += ln('M138 38v8M160 37v14M181 38v6M204 37v12M226 38v9', 2.4, '#d6b88c', { opacity: 0.8 });
  const shop = (x, w, glow, goods) => p(`M${x} 72H${x + w}V127H${x}Z`, '#3a2342', 1.6) + p(`M${x + 2} 76H${x + w - 2}V127H${x + 2}Z`, glow) + goods + ln(`M${x} 74H${x + w}`, 3, '#7f8a96') + ln(`M${x} 73.4H${x + w}`, 0.8, '#dfe6ec');
  const shirts = (x, y, cols) => ln(`M${x} ${y}h${cols.length * 9}`, 1) + cols.map((col, i) => p(`M${x + 1 + i * 9} ${y + 1.6}l2.4 -1.4h2.2l2.4 1.4l1 3.4l-2 .6v8h-6v-8l-2 -.6Z`, col, 0.9) + ln(`M${x + 3.6 + i * 9} ${y + 2}v10`, 0.4, '#fff')).join('');
  const pots = (x, y, m) => times(m, (i) => p(`M${x + i * 8} ${y}q-1 -6 0 -7h5q1 1 0 7Z`, ['#cfd8e0', C.gold, C.teal][i % 3], 0.9) + ln(`M${x + 1.4 + i * 8} ${y - 6}v4`, 0.7, '#fff'));
  block += shop(118, 38, '#ffcf6a', shirts(121, 80, [C.red, '#fff', C.green, C.pink]) + ln('M120 98H154M120 110H154', 1.2, '#8a4f28') + times(8, (i) => p(`M${121 + i * 4.2} 97.4v-4h3.6v4Z`, [C.blue, C.gold, C.pink, C.teal][i % 4], 0.6)) + times(8, (i) => p(`M${121 + i * 4.2} 109.4v-6h3.6v6Z`, [C.red, C.teal, '#fff', C.green][i % 4], 0.6)));
  block += shop(161, 40, '#ffb84a', pots(164, 90, 4) + ln('M163 91H199M163 104H199', 1.2, '#8a4f28') + pots(166, 103, 4) + dots(list(5, (i) => [166 + i * 7.6, 79.6]), 4.6, '#c9d4dc') + ln(times(5, (i) => `M${166 + i * 7.6} 75v3`), 0.6)) + shop(206, 38, '#ffd98a', shirts(209, 80, [C.gold, C.blue, C.red]) + ln('M208 98H242', 1.2, '#8a4f28') + pots(210, 97, 4));
  block += [115, 157, 202].map((x) => p(`M${x} 68H${x + 5}V128H${x}Z`, '#fff3d0', 1.6) + p(`M${x + 3} 68H${x + 5}V128H${x + 3}Z`, WS) + p(`M${x - 1} 120H${x + 6}V128H${x - 1}Z`, C.green, 1)).join('');
  // signboards: a shoe, scissors, a kulfi
  const board = (x, w, col, art) => p(`M${x} 60H${x + w}V71H${x}Z`, col, 1.8) + dots(list(Math.floor(w / 4), (i) => [x + 2.4 + i * 4, 61.8]).concat(list(Math.floor(w / 4), (i) => [x + 2.4 + i * 4, 69.4])), 1.1, '#fff3da') + art;
  block += board(121, 32, C.red, p('M129 68C128 64 131 63 133 64C136 65 139 67 142 67Q146 67 145 63Q149 65 146 68.6Z', C.gold, 0.8)) + board(164, 34, '#1f6fd0', ln('M175 63l12 5M175 68l12 -5', 1.6, '#fff') + dots([[173.6, 62.4], [173.6, 68.6]], 3.2, C.gold)) + board(208, 32, C.pink, p('M219 68.4L230 62.4Q234 64 232 67L221 69.4Z', '#fff3da', 0.9) + ln('M213 69l6 -1', 1.2, C.gold));

  // --- wires, and a crow that came prepared
  const wires = ln('M-2 34Q60 44 118 32M-2 40Q60 52 118 38', 1) + at(94, 39.6, 0.72, 0, p('M-9 2C-6 -8 2 -10 6 -7Q7 -12 11 -11Q14 -10 13 -7L18 -5.4L12.6 -4Q11 4 1 4L-14 8Z', '#2b2a3a', 1.2) + ln('M-6 1q5 -5 11 -3', 1.2, '#6a6a88') + c(11, -8, 0.9, '#fff') + ln('M1 4v4M4 4v4', 1.4) + ln('M6 -6Q8 -18 4 -26', 1.8) + p('M-13 -22Q3 -42 20 -24Q15 -26 12 -22Q8 -27 3 -22Q-1 -27 -5 -21Q-9 -25 -13 -22Z', C.red, 1.6) + ln('M3 -33Q2 -28 3 -23', 0.8, '#fff')) + bird(20, 32, 0.9, '#26304f') + bird(30, 28, 0.7, '#26304f');

  // --- road, and the puddle that thinks big
  let road = p('M-2 124H242V182H-2Z', '#7b7f92', 2) + p('M-2 124H242V130H-2Z', '#c9c2b4', 1.6) + ln(times(14, (i) => `M${4 + i * 18} 124v6`), 0.8, '#7f7a80') + dots(list(40, () => [a.between(0, 240), a.between(133, 178)]), 1.2, '#5e6276') + ln('M4 136h18M-2 146h12M8 172h26M214 176h20', 1.2, '#a9adbf');
  const poolD = 'M22 162C24 150 64 153 88 151C120 148 160 152 190 150C224 148 247 153 247 163C246 177 200 180 150 179C90 181 20 177 22 162Z';
  const pool = a.solid(poolD, '#5ba6cc', { w: 2, sh: '#2f6f9f', dy: 3, dx: 0, inside: p('M118 146H246V158Q200 164 118 159Z', '#f2dcb0', 0, INK, { opacity: 0.4 }) + ln('M40 163q8 -3 16 0t16 0M66 172q10 -3 20 0t20 0t20 0M150 158q8 -3 16 0t16 0M176 169q10 -3 20 0t20 0', 1.4, '#e6f8ff') + ln('M100 180A54 26 0 0 1 200 178', 3, '#ffe03a', { opacity: 0.4 }) + ln('M96 180A58 30 0 0 1 204 178', 3, C.red, { opacity: 0.35 }) });
  const boat = p('M205 166l12 -1l-3 6h-7ZM210 165l1 -7l5 6Z', '#fff', 1.2);

  // --- the wagon that brought him
  const L = 2.8;
  const wheel = (x) => c(x, 122, 10, '#2a2630', L) + c(x, 122, 5.6, '#dfe5ea', 1.2) + ln(times(6, (i) => { const t = (i * Math.PI) / 3; return `M${x} 122L${n(x + Math.cos(t) * 5)} ${n(122 + Math.sin(t) * 5)}`; }), 0.9) + c(x, 122, 1.8, C.gold, 0.8);
  const rose = a.stamp(times(6, (i) => at(0, 0, 1, i * 60, p('M0 0C-3 -2 -3 -7 0 -7.4C3 -7 3 -2 0 0Z', C.pink, 0.8))) + c(0, 0, 2.2, C.gold, 0.8));
  const vanD = 'M-14 120V62Q-14 54 -4 54H52Q62 54 66 62L74 84Q84 86 85 94V120Z';
  let van = a.solid(vanD, '#fff8e8', { w: L * 1.2, sh: '#c3b0b8', dy: -5, dx: -2, inside: p('M-14 96H86V104H-14Z', C.green) + p('M-14 104H86V108H-14Z', C.gold) + ln('M-14 96H86M-14 104H86M-14 108H86', 1) + ln('M-10 100l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2l4 2l4 -2', 1.2, '#fff') });
  const rider = (x, skin, col, extra = '') => p(`M${x - 6} 85q0 -8 6 -8t6 8Z`, col, 1) + c(x, 72, 5, skin, 1) + p(`M${x - 5} 72a5 5 0 0 1 10 -1q-5 -2 -10 1Z`, INK) + dots([[x - 1.6, 72.6], [x + 2, 72.6]], 1, INK) + extra;
  van += p('M-10 63H14V85H-10ZM18 63H38V85H18Z', '#bfe6ee', 1.8) + rider(-2, C.skin[1], C.blue, ln('M-4 75.4h4', 0.8)) + rider(28, C.skin[2], C.pink, e(28.4, 75.4, 1.4, 1.6, '#6d1220')) + ln('M-8 83L2 65M20 81L28 66', 1.6, '#fff', { opacity: 0.65 }) + p('M58 63L66 84H54V63Z', '#bfe6ee', 1.8) + p('M41 62H54V118H41Z', '#4a3550', 1.8) + p('M74 88h8q3 2 3 7h-9Z', '#ffe9a0', 1.6) + p('M66 114H90V120H66Z', '#8d95a3', 1.8) + rose(8, 91, 0.72) + rose(28, 91, 0.72) + rose(70, 92, 0.6);
  van += wheel(6) + wheel(66);
  // luggage on the roof: he packed for the beach
  const rack = ln('M-10 54V48H58V54M4 54V48M22 54V48M40 54V48', 2.4) + p('M-8 47V33H14V47Z', '#c0432f', 1.8) + ln('M-8 40H14M3 33V47', 1.2, C.gold) + p('M16 47V37Q16 35 18 35H34V47Z', C.teal, 1.8) + ln('M20 35v12M30 35v12', 1.4, '#8a4f28') + p('M-14 32C10 24 44 22 70 30C46 38 10 38 -14 32Z', C.gold, 2.2) + ln('M-12 32Q28 27 68 30', 1.4, C.red) + p('M52 31q6 -4 14 -1q-6 4 -14 1Z', C.blue, 0.8) + ln('M4 24L6 47M46 23L42 47', 1.2, '#7a4a2a');
  const conductor = small(a, { x: 47, y: 118, s: 0.62, line: 2, cloth: '#5f7fd6', legs: '#3d4d8a', vest: '#7a4a2a', hat: 'cap', hatColor: C.red, skin: C.skin[3], stache: 'thin', turn: 0.6, eyes: 'happy', mouth: 'grin', ...(egg && { cls: 'kc', moods: [{ eyes: 'shut', mouth: 'flat', brow: 2 }] }), arms: { l: [-12, -42, 'fist'], r: [27, -72, 'point'] } });

  // --- the chai man has seen this before
  const chai = small(a, { x: 196, y: 132, s: 0.82, line: 2.3, cloth: '#fff', legs: '#fff', apron: '#d9b25a', belly: 1, hat: 'topi', hatColor: C.green, stache: 'handlebar', skin: C.skin[1], turn: -0.5, eyes: 'happy', mouth: 'grin', ...(egg && { cls: 'kt', moods: [{ eyes: 'wide', mouth: 'flat', brow: -2 }] }), arms: { l: [-24, -46, 'fist'], r: [15, -40, 'fist'] } }) +
    at(171, 94, 1, 0, p('M-7 0Q-9 -10 0 -11Q9 -10 7 0Z', '#dfe5ea', 1.8) + ln('M-7 -7Q0 -20 7 -7', 1.8) + p('M-7 -6L-13 -10L-12 -5L-7 -2Z', '#dfe5ea', 1.4) + c(0, -12, 1.5, C.red, 0.9) + ln('M-3 -7v5', 1.2, '#fff') + ln('M-14 -12q-3 -3 0 -6t0 -6', 1.2, '#fff', { opacity: 0.9 }));

  // --- the holidaymaker
  const S = 1.12, X = 113, Y = 146;
  const shirt = a.pattern(17, 17, p(tufts([[4, 1], [8, 4], [7, 9], [2, 9], [0.6, 4]], 3, 1.6), C.red, 0.5) + c(4.2, 5.2, 1.3, C.gold) + p('M10 12q3 -3.4 6 0q-3 3.4 -6 0ZM16 12l1 -1.6v3.2Z', '#fff', 0.5) + ln('M11 3q2 -2 4 0M1 13q2 -2 4 0', 1, '#ffe58a'));
  const skin = C.skin[2];
  const ring = (front) => {
    const band = front ? 'M-33 -36C-33 -24 -18 -18 0 -18C18 -18 33 -24 33 -36C33 -44 26 -45 24 -40C20 -34 10 -32 0 -32C-10 -32 -20 -34 -24 -40C-26 -45 -33 -44 -33 -36Z' : 'M-33 -38C-30 -48 -14 -52 0 -52C14 -52 30 -48 33 -38Z';
    return front ? a.solid(band, '#fff', { w: 2.4, sh: '#c9b0c0', dy: -3, dx: 0, inside: p('M-34 -44H-22L-18 -20L-30 -22ZM-8 -36H8L7 -14H-7ZM22 -44H34L30 -22L18 -20Z', C.red) + ln('M-28 -36Q-16 -26 0 -25.6', 1.8, '#fff', { opacity: 0.8 }) }) : p(band, '#d8a0a8', 2.4);
  };
  const duck = at(3, -4, 0.88, 0, p('M22 -38C20 -50 22 -60 32 -61C42 -62 45 -52 40 -46C38 -43 38 -38 37 -34Z', C.gold, 2.4) + p('M41 -54L52 -52L42 -47Z', '#ff7a2a', 1.7) + c(35, -54, 3, '#fff', 1.2) + c(36, -53.6, 1.5, INK) + ln('M26 -52q2 -5 6 -6', 1.4, '#fff2b0'));
  const hatShape = p('M-20 -9C-14 -14 14 -14 20 -9C17 -4 -17 -4 -20 -9Z', '#f0c860', 2) + p('M-11 -10C-12 -22 -7 -25 0 -25C7 -25 12 -22 11 -10Q0 -7 -11 -10Z', '#ffdf8a', 2) + p('M-11.4 -13Q0 -10 11.4 -13L11 -9.6Q0 -6.8 -11 -9.6Z', C.red, 1.2) + ln('M-6 -22q2 -2 5 -2M-17 -8.6q8 -2.6 14 -2.6M8 -21l1 6', 0.8, '#b98a2a');
  const base = { s: S, line: 3.1, legs: skin, shoe: C.pink, cloth: '#1fb0b8', print: shirt, belly: 1, hem: -29, skin, stache: 'thick', hair: 'short' };
  const body = person(a, { ...base, x: X, y: Y, turn: 0.35, look: [1.4, -0.2], eyes: 'open', mouth: 'ooh', brow: -2, tilt: -4, feet: [[-8, 0], [8, 0]], ...(egg && { cls: 'km', moods: [{ eyes: 'happy', mouth: 'grin', turn: 0.2 }] }), arms: { l: [-32, -40, 'fist'], r: [13, -91, 'open', { turnHand: -46 }] } });
  const hatOn = at(X - 1, Y - 97, 1.12, -6, hatShape);
  const bucket = at(X - 37, Y - 43, 1, 0, ln('M-8 0Q0 -14 8 0', 1.8) + p('M-9 0H9L6 17H-6Z', C.red, 2.2) + p('M4 1H8L5.4 16H2.6Z', '#96203a') + e(0, 0, 9, 2.6, '#8a1f2a', 1.6) + dots([[-4, 8], [2, 11]], 3, C.gold) + at(0, -2, 1.35, 0, p('M-7 -1C-10 -6 -5 -9 -2 -6L2 -6C5 -9 10 -6 7 -1Z', '#ff7a3a', 1.6) + ln('M-6 -7l-4 -5M6 -7l4 -5', 1.8) + p('M-12 -11l-3 -5l4 1.6l2 -3l1 5ZM12 -11l3 -5l-4 1.6l-2 -3l-1 5Z', '#ff7a3a', 1.4) + dots([[-2.4, -8], [2.4, -8]], 3.6, '#fff') + dots([[-2.4, -8], [2.4, -8]], 1.8, INK)));
  const brolly = at(X - 30, Y - 62, 1, -17, ln('M0 44V-52', 2.6) + ln('M0 44V-52', 1, '#dfe5ea') + p('M-4 28C-9 4 -5 -28 0 -46C5 -28 9 4 4 28Q0 32 -4 28Z', C.gold, 2.4) + p('M-1 -36C2 -20 2 10 0 30Q3 31 4 28C9 4 5 -28 0 -46Z', C.red) + ln('M-3 24Q-5 0 -1.4 -26', 0.9) + ln('M-6 6Q0 10 6 6', 2.2, '#fff3da'));
  return { a, sky, block, wires, road, pool, van, rack, conductor, chai, ring, duck, hatOn, hatShape, bucket, brolly, body, base, X, Y, S, boat };
}

const wear = (q, inner) => at(q.X, q.Y, q.S, 0, inner);

export function painting() {
  const q = picture();
  q.a.save(q.sky + q.block + q.wires + q.road + q.pool + q.boat + q.rack + q.van + q.conductor + q.chai + q.brolly + wear(q, q.ring(false)) + q.body + q.hatOn + wear(q, q.ring(true) + q.duck) + q.bucket);
}

/** The joke: any water is the sea if you believe in it. */
export function joke() {
  const q = picture(true), { a, base } = q, T = 2600, SPLASH = 1240;
  const wearing = (inner) => at(108, 186, 1.12, 0, inner);
  const cup = at(27, -66, 1, 0, p('M-5 -9H5L4 2H-4Z', '#fff', 1.7) + p('M-4.6 -7H4.6L4.4 -4H-4.4Z', '#b8682f') + ln('M5 -7q5 1 0 6', 1.4) + ln('M-2 -12q-2 -3 0 -5M2 -12q2 -3 0 -5', 1.1, '#fff'));
  const lounger = person(a, { ...base, x: 108, y: 186, feet: null, turn: 0.2, glasses: 'dark', eyes: 'open', mouth: 'grin', brow: -2, tilt: 7, arms: { l: [-17, -86, 'open', { turnHand: 60 }], r: [26, -60, 'fist', { over: cup }] } }) + at(112, 88.5, 1.12, 7, q.hatShape);
  const sole = (x, rot) => at(x, 164, 1, rot, p('M-6 -13C-9 -13 -9 -4 -6.4 3C-5 10 5 10 6.4 3C9 -4 9 -13 6 -13Q0 -16 -6 -13Z', C.pink, 2.2) + ln('M-4 -9Q0 -3 4 -9M0 -4V-10', 1.6, C.gold) + dots([[-5, -15], [-1.8, -16.6], [1.6, -16.6], [4.8, -15.4]], 4.6, INK) + dots([[-5, -15], [-1.8, -16.6], [1.6, -16.6], [4.8, -15.4]], 2.8, C.skin[2]));
  const parasol = at(157, 152, [0.8, 1], -7, ln('M0 8V-108', 4.4) + ln('M0 8V-108', 2, '#dfe5ea') + p('M-44 -84C-40 -112 40 -112 44 -84Q36 -90 29 -84Q22 -90 15 -84Q8 -90 0 -84Q-8 -90 -15 -84Q-22 -90 -29 -84Q-36 -90 -44 -84Z', C.gold, 3) + p('M-29 -84C-26 -98 -14 -105 0 -105C-8 -100 -14 -94 -15 -84Q-22 -90 -29 -84ZM0 -84V-105C8 -100 14 -94 15 -84Q8 -90 0 -84ZM29 -84C28 -98 18 -104 0 -105C24 -106 40 -98 44 -84Q36 -90 29 -84Z', C.red, 1.4) + c(0, -107, 2.4, C.gold, 1.4));
  const blob = 'M-60 40C-72 10 -58 -8 -46 0C-48 -30 -30 -44 -22 -18C-20 -58 2 -70 8 -26C16 -56 38 -52 36 -14C48 -34 64 -22 58 4C74 0 72 26 64 40Q0 58 -60 40Z';
  const wave = p(blob, '#8fd4f0', 3.4) + p('M-44 36C-52 16 -44 4 -36 12C-34 -10 -22 -18 -16 2C-12 -24 2 -30 6 -4C14 -24 28 -18 28 6C40 -4 50 6 46 36Q0 46 -44 36Z', '#e6f8ff', 1.6) + dots([[-62, -14], [-40, -40], [-12, -66], [24, -64], [52, -38], [74, -12], [-74, 14]], 7, INK) + dots([[-62, -14], [-40, -40], [-12, -66], [24, -64], [52, -38], [74, -12], [-74, 14]], 4.4, '#8fd4f0');
  const drips = (x, y) => p([[-14, 0], [-9, 12], [13, 4], [9, 16], [-2, 22]].map(([u, v]) => `M${x + u} ${y + v}q3 5 0 6.4q-3 -1.4 0 -6.4Z`).join(''), '#8fd4f0', 1);
  const fish = at(196, 47, 0.9, -12, p('M-12 0C-8 -7 3 -7 9 -1L16 -6V6L9 1C3 7 -8 7 -12 0Z', '#ff9a3c', 1.9) + dots([[-6, -1]], 3.6, '#fff') + dots([[-6.4, -1]], 2, INK) + ln('M0 -4q2 4 0 8M4 -3q2 3 0 6M-11 1q2 1 3 0', 0.9, '#a8480f'));
  const css = motion(T, {
    kman: { origin: [q.X, q.Y], stops: [[0, 'opacity:1;' + mv()], [130, 'opacity:1;' + mv(0, 0, -3)], [340, 'opacity:1;' + mv(0, 0, 3)], [560, 'opacity:1;' + mv()], [700, 'opacity:1;' + mv(0, 3, 0, [1.05, 0.93])], [780, 'opacity:1;' + mv(0, -8)], [860, 'opacity:1;' + mv(0, 3, 0, [1.07, 0.9])], [1060, 'opacity:1;' + mv(-3, -52, -16)], [SPLASH, 'opacity:1;' + mv(-5, 16, -4)], [SPLASH + 8, 'opacity:0;' + mv(-5, 16, -4)], [T, 'opacity:0;' + mv()]] },
    kmh: { stops: during(0, 620) },
    kmh1: { stops: during(620) },
    kcr: { origin: [12.5, -57], stops: [[0, mv()], [360, mv()], [500, mv(0, 0, 62)], [580, mv(0, 0, 52)], [660, mv(0, 0, 62)], [1300, mv(0, 0, 62)], [1500, mv(0, 0, 118)], [T, mv(0, 0, 118)]] },
    kch: { stops: during(0, SPLASH + 160) },
    kch1: { stops: during(SPLASH + 160) },
    kth: { stops: during(0, SPLASH + 160) },
    kth1: { stops: during(SPLASH + 160) },
    kwave: { origin: [112, 176], stops: [[0, 'opacity:0;' + mv(0, 0, 0, 0.1)], [SPLASH - 10, 'opacity:0;' + mv(0, 0, 0, 0.1)], [SPLASH, 'opacity:1;' + mv(0, 0, 0, 0.5)], [SPLASH + 170, 'opacity:1;' + mv(0, -6, 0, 2.5)], [SPLASH + 330, 'opacity:1;' + mv(0, 20, 0, [2.6, 1.9])], [SPLASH + 560, 'opacity:1;' + mv(0, 70, 0, [2.4, 0.5])], [SPLASH + 580, 'opacity:0;' + mv(0, 70, 0, [2.4, 0.5])], [T, 'opacity:0;' + mv()]] },
    kafter: { stops: during(SPLASH + 180) },
    klie: { origin: [108, 160], stops: [[0, mv()], [1700, mv()], [1900, mv(0, -2, -2)], [2120, mv(0, 1, 1)], [2360, mv(0, -1, -1)], [T, mv()]] },
    kpar: { origin: [157, 152], stops: [[0, mv(0, 0, 0, [0.12, 1])], [1740, mv(0, 0, 0, [0.12, 1])], [1880, mv(0, 0, 0, [1.12, 1.03])], [1980, mv()], [T, mv()]] },
    kfish: { origin: [196, 47], stops: [[0, 'opacity:0;' + mv(-60, 60, -200)], [SPLASH + 200, 'opacity:0;' + mv(-60, 60, -200)], [SPLASH + 210, 'opacity:1;' + mv(-44, -30, -160)], [SPLASH + 440, 'opacity:1;' + mv(-16, -44, -60)], [1960, 'opacity:1;' + mv()], [2080, 'opacity:1;' + mv(0, -3, 14)], [2200, 'opacity:1;' + mv()], [2320, 'opacity:1;' + mv(0, -3, -12)], [2440, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    kdrip: { stops: [[0, 'opacity:0'], [SPLASH + 180, 'opacity:0'], [SPLASH + 190, 'opacity:1;' + mv(0, -4)], [T, 'opacity:1;' + mv(0, 8)]] },
  });
  a.joke(q.sky + q.block + q.wires + q.road + q.pool + q.boat + q.rack + q.van + q.conductor + q.chai + `<g class="kdrip">${drips(50, 66)}${drips(196, 66)}</g>` +
    `<g class="kman">${q.brolly}${wear(q, q.ring(false))}${q.body}${q.hatOn}${wear(q, q.ring(true) + q.duck)}${q.bucket}</g>` +
    `<g class="kafter"><g class="kpar">${parasol}</g><g class="klie">${wearing(q.ring(false))}${lounger}${wearing(q.ring(true) + q.duck)}${sole(94, -10)}${sole(122, 10)}</g>${ln('M58 170q10 -5 20 0M136 172q10 -5 20 0M76 177q12 -4 24 0t24 0', 2, '#e6f8ff')}</g><g class="kfish">${fish}</g><g class="kwave">${at(112, 150, 1, 0, wave)}</g>`, css);
}
