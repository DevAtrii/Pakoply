// E-7: moonlight on marble, a guard fast asleep, and something from the hills that is not his cat.
import { Art, C, INK, at, c, coarse, comb, cloud, dark, dots, during, e, light, limb, ln, mass, mix, motion, mv, n, p, person, pine, poly, r, times, tube, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));
const FUR = '#f4ad3d', DEEP = '#a8552a', PALE = '#fff0d0', SPOT = '#4a2418', MOON = '#a9ccff';

/** Leopard spots on a loose grid, to be clipped inside a shape. */
function spots(a, x0, y0, x1, y1, step, size = 1) {
  let ring = ''; const heart = [];
  for (let y = y0, k = 0; y < y1; y += step * 0.86, k++) for (let x = x0 + (k % 2) * step * 0.5; x < x1; x += step) {
    const [px, py, s] = [x + a.between(-1, 1), y + a.between(-1, 1), size * a.between(0.85, 1.15)];
    ring += `M${n(px - 2.2 * s)} ${n(py + 1.2 * s)}q${n(-1 * s)} ${n(-3 * s)} ${n(1.8 * s)} ${n(-3.6 * s)}M${n(px + 1.2 * s)} ${n(py - 2.4 * s)}q${n(2.2 * s)} ${n(1 * s)} ${n(1 * s)} ${n(3.6 * s)}M${n(px - 1 * s)} ${n(py + 2.6 * s)}h${n(1 * s)}`;
    heart.push([px, py]);
  }
  return dots(heart, 3 * size, '#d9822c') + ln(ring, 1.7 * size, SPOT);
}
/** Head on 0,0, about 40 wide. mood: curious, purr, proud. */
function catHead(a, mood = 'curious') {
  const lw = 2.4;
  const ear = (k) => a.solid(`M${k * 7} -14C${k * 8} -23 ${k * 19} -25 ${k * 20} -15C${k * 20.4} -9 ${k * 17} -6 ${k * 14} -5Z`, FUR, { w: lw, sh: DEEP, inside: p(`M${k * 10} -13Q${k * 12} -20 ${k * 17} -16Q${k * 18} -10 ${k * 14} -8Z`, '#7a3522') });
  const skull = tufts([[0, -18], [-13, -14], [-19, -2], [-20, 8], [-12, 15], [0, 17], [12, 15], [20, 8], [19, -2], [13, -14]], 6, 1.5);
  let out = ear(-1) + ear(1) + a.solid(skull, FUR, { w: lw * 1.1, sh: DEEP, dx: -3, dy: -1.6, inside: p('M-17 12Q-12 3 -7 6Q0 0 7 6Q12 3 17 12Q8 20 0 19Q-8 20 -17 12Z', PALE) + dots([[-4, -15], [4, -15], [0, -12], [-8, -11.6], [8, -11.6], [-4, -9.4], [4, -9.4], [-13, -8], [13, -8], [-17, -2], [17, -2], [-17.4, 3], [17.4, 3], [-15, 8], [15, 8]], 2.6, SPOT) + ln('M-15 -12Q-20 -4 -19 6', 1.6, MOON, { opacity: 0.7 }) });
  const eye = (k) => mood === 'purr' ? ln(`M${k * 8 - 4.6} -1Q${k * 8} -6 ${k * 8 + 4.6} -1`, 2.4) : e(k * 8, -2, 5.4, mood === 'proud' ? 3.8 : 5.6, '#d8f27a', 1.7) + c(k * 8 + (mood === 'proud' ? 0 : 1.6), -1.6, mood === 'proud' ? 2.4 : 3.4, INK) + c(k * 8 - 0.2, -3.4, 1.4, '#fff') + (mood === 'proud' ? ln(`M${k * 8 - 6} -5.4L${k * 8 + 6} -5.4`, 2.4) : '');
  out += ln('M-13 1Q-13 6 -9 9M13 1Q13 6 9 9', 1.8, SPOT) + eye(-1) + eye(1);
  out += p('M-9 9Q-8 3 0 4.4Q8 3 9 9Q8 14.6 0 13.6Q-8 14.6 -9 9Z', '#fff9ea', 1.4) + p('M-3.6 3.2Q0 1.6 3.6 3.2Q3 6.6 0 7.4Q-3 6.6 -3.6 3.2Z', '#e8706a', 1.2) + ln('M0 7.4V9.6M0 9.6Q-3 12.4 -6 10.4M0 9.6Q3 12.4 6 10.4', 1.5) + dots([[-5, 7.6], [-6.4, 9.4], [5, 7.6], [6.4, 9.4]], 0.9, INK) + ln('M-9 8L-22 5M-9 10L-22 11.4M9 8L22 5M9 10L22 11.4', 0.9, '#fff');
  return out;
}

const NECK = [47, -42, 1.12, 6];

function picture(egg = false) {
  const a = new Art('islamabad-e-7', 77);
  // --- night sky, hills with a few lights climbing up them
  let back = r(0, 0, 240, 110, a.fade([[0, '#0d1440'], [0.6, '#2a2f86'], [1, '#6a4bb0']]));
  back += c(122, 27, 30, a.glow([[0, '#fff8dc', 0.6], [1, '#8f9cff', 0]])) + c(122, 27, 16, '#fff6d6', 1.4, '#c9b6e8') + dots([[115, 22], [128, 33]], 5, '#ecd9b4') + dots([[121, 36], [130, 21], [112, 31]], 2.6, '#ecd9b4');
  back += dots(list(34, () => [a.between(2, 238), a.between(2, 52)]), 0.8, '#fff') + dots(list(9, () => [a.between(4, 236), a.between(3, 40)]), 1.5, '#ffe9a8') + cloud(a, 162, 34, 0.5, '#5a5fc0', '#1b1f66') + cloud(a, 84, 20, 0.36, '#5a5fc0', '#1b1f66');
  back += p('M0 58L18 44L40 54L62 36L88 50L110 40L134 54L158 38L184 52L206 42L240 56V112H0Z', '#2b2c74', 1.2) + p('M0 74Q40 52 82 66T160 62T240 70V112H0Z', '#1e2560', 1.2);
  back += dots([[170, 60], [175, 58], [181, 58.6], [186, 56], [180, 53], [173, 51.4], [166, 50], [161, 47], [158, 43]], 1.2, '#ffd36a');
  const tree = pine(a, '#141a4a', '#232b70', '#5a68c0');
  back += [[112, 72, 0.4], [124, 70, 0.46], [136, 74, 0.5], [150, 71, 0.44], [164, 75, 0.54], [226, 78, 0.6], [212, 76, 0.5]].map((q) => tree(...q)).join('');

  // --- the villa: columns, warm windows, far too much marble
  const M = '#d5dcf4', MS = '#7f88c4';
  let villa = p('M-4 40H104V112H-4Z', M, 2) + p('M86 41H104V112H86Z', MS) + p('M-4 34H108V41H-4Z', '#eef1ff', 1.8) + p('M-4 72H108V77H-4Z', '#eef1ff', 1.6) + ln('M-4 38.6H107M-4 75H107', 0.7, MS);
  const baluster = (x0, x1, y) => p(`M${x0} ${y - 9}H${x1}V${y - 7}H${x0}Z`, '#eef1ff', 1) + ln(times(Math.floor((x1 - x0) / 3.4), (i) => `M${n(x0 + 2 + i * 3.4)} ${y - 7}v6`), 1.7, INK) + ln(times(Math.floor((x1 - x0) / 3.4), (i) => `M${n(x0 + 2 + i * 3.4)} ${y - 7}v6`), 0.9, '#eef1ff');
  const lit = a.fade([[0, '#fff0a8'], [1, '#ff9d3c']]);
  const window1 = (x, y, w, h, who = '') => p(`M${x} ${y}V${y - h}Q${x + w / 2} ${y - h - w * 0.7} ${x + w} ${y - h}V${y}Z`, lit, 1.5) + who + p(`M${x} ${y}V${y - h}Q${x + 1} ${y - h - 3} ${x + 3} ${y - h - 3.4}Q${x + 4} ${y - h * 0.5} ${x + 1} ${y}ZM${x + w} ${y}V${y - h}Q${x + w - 1} ${y - h - 3} ${x + w - 3} ${y - h - 3.4}Q${x + w - 4} ${y - h * 0.5} ${x + w - 1} ${y}Z`, C.red, 0.5) + ln(`M${x + w / 2} ${y - h - w * 0.32}V${y}M${x} ${y - h}H${x + w}`, 0.7, '#7a3a1c');
  villa += window1(6, 71, 14, 18) + window1(31, 71, 14, 18, p('M36 71q0 -10 4 -10t4 10Z', '#7a3a6a', 0.6) + c(40, 58.6, 2.6, '#c98a5a', 0.6) + p('M37 58.6a3 3 0 0 1 6 0Z', INK)) + window1(56, 71, 14, 18, p(tufts([[58.6, 70], [59.4, 65], [63, 63], [66.6, 65], [67.4, 70]], 2.4, 1), '#fff', 0.7) + c(63, 59, 3.2, '#fff', 0.7) + c(59.6, 59.6, 1.9, '#fff', 0.6) + c(66.4, 59.6, 1.9, '#fff', 0.6) + dots([[62, 58.6], [64.2, 58.6]], 0.8, INK) + dots([[63.1, 60.2]], 1, INK) + p('M63 56l-2.4 -1.4v2.8ZM63 56l2.4 -1.4v2.8Z', C.pink, 0.4)) + window1(81, 71, 14, 18) + baluster(0, 104, 72);
  villa += window1(4, 112, 17, 22) + p('M33 112V86Q46 74 59 86V112Z', '#8a4a22', 1.8) + p('M36 112V88Q46 79 56 88V112Z', '#b5672e', 1) + ln('M46 82V112M39 92h4v6h-4ZM49 92h4v6h-4ZM39 101h4v7h-4ZM49 101h4v7h-4Z', 0.8, '#5a2a14') + dots([[44, 100], [48, 100]], 1.4, C.gold) + window1(72, 112, 17, 22);
  villa += [-2, 26, 62, 94].map((x) => p(`M${x} 77H${x + 6}V112H${x}Z`, '#eef1ff', 1.5) + p(`M${x + 4} 77H${x + 6}V112H${x + 4}Z`, MS) + p(`M${x - 1.6} 77H${x + 7.6}V80H${x - 1.6}Z`, '#fff', 1) + ln(`M${x + 1.6} 82V110`, 0.6, '#a9b3e0')).join('');
  villa += [23, 48.5, 74].map((x) => p(`M${x} 60h5l-1 5h-3Z`, '#fff3c4', 0.9) + ln(`M${x + 2.5} 57v3`, 1)).join('') + ln('M22 46q6 3 12 0M50 48q8 -2 14 1M72 45q5 2 10 0M90 58q5 5 10 2M89 92q5 4 12 1M23 84q1 6 -1 12M66 84q3 8 0 14', 0.6, MS);
  villa += p('M10 34L52 21L94 34Z', '#eef1ff', 1.8) + p('M24 32.4L52 24L80 32.4Z', MS, 0.8) + p('M46 32.4Q46 27 52 26.4Q58 27 58 32.4Z', C.gold, 0.9) + ln('M52 26.6V32M48 29l8 0', 0.6);
  villa += p('M-2 110H98V125H-2Z', '#2f6f6a', 1.4) + ln(times(24, (i) => `M${n(1 + i * 4)} ${122 - (i % 3) * 2}l1.4 -4M${n(3 + i * 4)} ${117 - (i % 2) * 3}l-1 -3`), 0.9, '#6cc49a') + p('M30 112H62L68 125H24Z', '#dfe5fb', 1.3) + ln('M28.6 116H63.6M26.6 120.4H65.8', 0.8, MS);
  const ball = a.stamp(p('M-4.4 0L-3.4 -7H3.4L4.4 0Z', '#c9552f', 1.2) + c(0, -13, 7.4, '#1f5a5c', 1.4) + ln('M-4 -15q1 -3 4 -3.6M-1 -11q3 0 4 -3M-5 -11l1 2M3 -17l2 1', 1, '#6cc49a') + c(0, -23, 4.6, '#1f5a5c', 1.3) + ln('M-2 -25q1 -1.6 2.6 -1.6', 0.9, '#6cc49a'));
  villa += ball(25, 121, 0.9) + ball(67, 121, 0.9);
  // --- wall, gate post, bougainvillea
  let wall = p('M96 84H242V128H96Z', '#aab4e2', 2) + p('M94 80H242V87H94Z', '#e6ebff', 1.8) + ln('M96 85H242', 0.8, MS) + ln('M96 99H242M96 113H242M110 87V99M134 87V99M158 87V99M182 87V99M206 87V99M230 87V99M122 99V113M146 99V113M170 99V113M194 99V113M218 99V113M110 113V128M134 113V128M158 113V128M182 113V128M206 113V128M230 113V128', 0.6, '#6d78bd') + ln('M100 90q5 3 8 1M138 104q8 3 14 0M186 92q8 3 14 1M212 118q7 3 14 0M124 120q6 2 10 0', 0.6, '#e6ebff');
  const bloom = a.stamp(tuftBush(a));
  wall += bloom(222, 88, 1) + bloom(238, 96, 1.1) + bloom(206, 84, 0.72, 20) + bloom(130, 82, 0.6);
  const globe = (x) => p(`M${x - 6} 124V72H${x + 6}V124Z`, '#c5cef0', 2) + p(`M${x + 2} 124V72H${x + 6}V124Z`, MS) + p(`M${x - 8} 72V68H${x + 8}V72Z`, '#eef1ff', 1.6) + c(x, 60, 16, a.glow([[0, '#fff2b0', 0.9], [1, '#ffd36a', 0]])) + c(x, 61, 7, '#fff3c4', 1.7) + c(x - 2, 59, 2, '#fff') + ln(`M${x - 3} 82h6v6h-6ZM${x - 3} 94h6v6h-6Z`, 0.7, MS);
  wall += globe(103);
  // the real cat of the house, wide awake
  const pet = at(97, 34, 0.56, 0, ln('M-9 -2C-20 -2 -20 -18 -14 -22', 5.4) + ln('M-9 -2C-20 -2 -20 -18 -14 -22', 2.8, '#fff') + p(tufts([[-9, 0], [-11, -14], [-6, -22], [6, -22], [11, -14], [9, 0]], 4, 2.2), '#fff', 2) + p('M-10 -24L-11 -37L-4 -31H4L11 -37L10 -24Q8 -17 0 -17Q-8 -17 -10 -24Z', '#fff', 2) + e(-4.4, -26, 3.4, 4, '#ffe27a', 1) + e(4.4, -26, 3.4, 4, '#ffe27a', 1) + dots([[-4.6, -25], [4.2, -25]], 2, INK) + e(0, -19.6, 1.8, 1.6, '#7a1f2c', 0.8) + ln('M-6 -15H6', 2.2, C.red) + c(0, -13.4, 1.6, C.gold, 0.7));

  // --- the street
  let ground = p('M-2 124H242V136H-2Z', '#c9d0f0', 2) + p('M-2 132H242V136H-2Z', MS) + ln(times(12, (i) => `M${6 + i * 21} 124l-3 8`), 0.8, MS) + p('M-2 136H242V182H-2Z', '#3a3a78', 1.6) + ln('M10 158h34M78 158h34M146 158h34M214 158h34', 3, '#cfd4f4') + ln('M6 144h12M52 148h16M110 142h20M172 146h14M206 141h16M28 168h18M92 172h22M150 168h16M200 174h20', 0.8, '#5c5fae');
  ground += dots(list(26, (i) => [a.between(150, 240), a.between(126, 178)]), 2.2, '#d65ab8') + dots(list(14, () => [a.between(160, 240), a.between(126, 178)]), 1.2, '#ffb3ea');
  // --- street lamp at the right: a warm pool on the pavement
  const cone = a.fade([[0, '#ffe9a0', 0.55], [1, '#ffcf5a', 0.05]]);
  const lamp = p('M196 14L150 132H232L206 14Z', cone) + e(190, 130, 42, 6, '#ffe9a0', 0, INK, { opacity: 0.35 }) + p('M208 130V8H213V130Z', '#4a4f8c', 2) + ln('M209.6 12V128', 0.9, MOON) + p('M206 130H215L217 136H204Z', '#33386e', 1.8) + ln('M210.5 9Q210 1 200 3', 4.4) + ln('M210.5 9Q210 1 200 3', 1.8, '#7d84c4') + p('M191 6Q201 -4 210 6L207 11H194Z', '#4a4f8c', 2) + e(200.6, 11, 6.4, 2.6, '#fff6c8', 1.2) + p('M206 48H215V52H206Z', C.gold, 0.9);
  const moth = [[190, 20], [196, 25], [186, 28], [204, 21]].map(([x, y], i) => p(`M${x} ${y}q-3 -3 -3.4 0q.4 2 3.4 .6q3 1.4 3.4 -.6q-.4 -3 -3.4 0Z`, i % 2 ? '#fff3da' : '#ffd36a', 0.5)).join('');

  // --- the visitor
  const LW = 2.7;
  const leg = (pts, half, shade) => { const col = shade ? '#c97f33' : FUR; return a.solid(tube(pts, half), col, { w: LW, sh: DEEP, dx: -2, inside: spots(a, Math.min(...pts.map((q) => q[0])) - 12, Math.min(...pts.map((q) => q[1])) - 6, Math.max(...pts.map((q) => q[0])) + 12, -8, 9, 0.8) }) + p(((x, y) => `M${n(x - 6)} ${n(y - 5)}Q${n(x)} ${n(y - 8)} ${n(x + 6)} ${n(y - 5)}Q${n(x + 11)} ${n(y - 3)} ${n(x + 10)} ${n(y + 1)}Q${n(x + 2)} ${n(y + 3)} ${n(x - 6)} ${n(y + 1)}Z`)(...pts.at(-1)), shade ? '#d9b48c' : PALE, LW * 0.8) + ln(`M${n(pts.at(-1)[0] + 3)} ${n(pts.at(-1)[1] - 2)}v2.4M${n(pts.at(-1)[0] + 6.4)} ${n(pts.at(-1)[1] - 2)}v2.4`, 1); };
  const bodyD = 'M-46 -38C-36 -50 -12 -44 8 -46C22 -48 36 -52 41 -40C44 -28 36 -16 24 -14C8 -11 -16 -11 -32 -14C-48 -18 -54 -30 -46 -38Z';
  const tailPts = [[-44, -34], [-60, -30], [-69, -42], [-64, -58], [-54, -60]];
  const beast = {
    tail: a.solid(tube(tailPts, [4.6, 4.4, 4.4, 4.2, 3.4]), FUR, { w: LW, sh: DEEP, inside: ln('M-52 -36l2 8M-59 -36l-1 8M-64 -35l-6 4M-65 -43l-8 2M-65 -50l-7 -2M-62 -56l-4 -6', 2.4, SPOT) }) + c(-55, -60, 3.6, SPOT),
    body: leg([[-24, -22], [-20, -12], [-18, -2]], [8, 6, 5], 1) + leg([[18, -22], [12, -12], [15, -2]], [8, 6, 5], 1) + a.solid(bodyD, FUR, { w: LW * 1.15, sh: DEEP, dx: -1, dy: -5, inside: p('M-30 -16Q0 -20 30 -18L26 -8H-34Z', PALE) + spots(a, -46, -46, 38, -20, 10.5, 1.05) + ln('M-40 -43Q-14 -46 10 -45', 1.8, MOON, { opacity: 0.75 }) }) + leg([[-38, -28], [-46, -15], [-40, -2]], [12.5, 7, 5.4]) + leg([[29, -28], [31, -14], [33, -2]], [10, 6.6, 5.4]),
  };
  const cat = (inner) => at(85, 129, 0.98, 0, inner);

  // --- the guard, on duty in his own way
  const chair = p('M-22 -62Q-24 -70 -15 -70H15Q24 -70 22 -62L19 -24H-19Z', '#f6f7ff', 2.6) + p('M-13 -64H-9L-8 -28H-11.6ZM-4 -64H0L0 -28H-3.6ZM5 -64H9L8 -28H4.4Z', '#8f98cf', 1) + ln('M-18 -26L-23 0M18 -26L23 0', 5.4) + ln('M-18 -26L-23 0M18 -26L23 0', 2.8, '#dfe4fb');
  const arms = ln('M-20 -40H-25V-22M20 -40H25V-22', 5.4) + ln('M-20 -40H-25V-22M20 -40H25V-22', 2.8, '#f6f7ff');
  const KHAKI = '#7c93c8', shirt = '#a7bbe6';
  const sleeper = person(a, { x: 176, y: 129, s: 0.95, line: 2.6, feet: 'chair', hem: -26, belly: 1, cloth: shirt, legs: KHAKI, shoe: '#2b2140', skin: C.skin[1], pocket: 1, hat: 'cap', hatColor: '#23307a', stache: 'handlebar', eyes: 'shut', mouth: 'ooh', tilt: 13, nod: [3, 2], turn: -0.4, blush: true, ...(egg && { cls: 'eg', moods: [{ eyes: 'shut', mouth: 'smile', tilt: 9 }, { eyes: 'wide', mouth: 'shout', tilt: 0, nod: [0, -3], look: [-1, 0.6] }] }), arms: { l: [-37, -62, 'open', { turnHand: 14 }], r: [17, -26, 'fist'] } });
  const bubble = (egg ? '<g class="ebub">' : '<g>') + c(188, 66, 7, '#d8f4ff', 1.4, INK, { 'fill-opacity': 0.75 }) + ln('M184 64q1 -3 4 -3.4', 1.4, '#fff') + '</g>';
  const torch = at(192, 103, 0.9, -24, p('M-3 0L-4 -9L-6 -13H6L4 -9L3 0V12H-3Z', C.gold, 1.6) + p('M-6 -13H6V-15.6H-6Z', '#fff6c8', 1.2) + ln('M-3 2H3M-3 5H3', 0.8));
  const stool = at(222, 129, 0.9, 0, p('M-12 -16H12V-12H-12Z', '#b5672e', 1.8) + ln('M-9 -12L-11 0M9 -12L11 0M-9 -6H9', 2.4, '#7a3f1c') + p('M-9 -16V-32Q-9 -35 -5 -35H-1Q3 -35 3 -32V-16Z', C.red, 1.8) + p('M-7 -35V-39H1V-35Z', '#e8ecff', 1.4) + ln('M-6 -31V-19', 1.4, '#ff9a80') + ln('M-9 -26H3M-9 -23H3', 1, C.gold) + p('M5 -16V-22H11V-16Z', '#fff', 1.3) + ln('M7 -25q-2 -3 0 -5M10 -25q2 -3 0 -5', 1, '#fff'));
  return { a, back, villa, wall, pet, ground, lamp, moth, beast, cat, chair: at(176, 129, 0.95, 0, chair), arms: at(176, 129, 0.95, 0, arms), sleeper, bubble, torch, stool };
}
/** Bougainvillea hanging over a wall. */
function tuftBush(a) {
  const pts = list(46, () => { const t = a.between(0, Math.PI * 2), q = Math.sqrt(a.rand()); return [Math.cos(t) * 20 * q, Math.sin(t) * 13 * q + 2]; });
  return coarse(p(tufts([[-22, 0], [-16, -12], [0, -15], [16, -12], [22, 0], [18, 12], [6, 18], [-4, 13], [-14, 18]], 5, 3), '#1f4a5c', 1.6)) + dots(pts, 5, '#8f2f94') + dots(pts.map(([x, y]) => [x - 0.6, y - 0.8]), 3.2, '#e25cc0') + dots(pts.filter((_, i) => i % 3 === 0), 1.2, '#ffd9f4');
}

export function painting() {
  const q = picture();
  q.a.save(q.back + q.villa + q.pet + q.wall + q.ground + q.lamp + q.moth + q.chair + q.stool + q.cat(q.beast.tail + q.beast.body) + q.cat(at(...NECK, catHead(q.a))) + q.sleeper + q.arms + q.torch + q.bubble);
}

/** The joke: he strokes the cat, thinks about it, looks again. Two seconds later the cat has his job. */
export function joke() {
  const q = picture(true), { a } = q, T = 2600;
  const seat = (inner) => at(176, 129, 0.95, 0, inner);
  const trunk = 'M-13 -58C-24 -48 -27 -30 -20 -22H20C27 -30 24 -48 13 -58Z';
  const boss = ln('M18 -26C34 -24 36 -6 28 2', 8.4) + ln('M18 -26C34 -24 36 -6 28 2', 4.4, FUR) + ln('M29 -18l5 -2M31 -8l5 1', 2, SPOT) + a.solid(trunk, FUR, { w: 2.8, sh: DEEP, dx: -3, inside: p('M-7 -58Q-12 -36 -8 -22H9Q12 -38 7 -58Z', PALE) + spots(a, -26, -54, -8, -20, 9, 0.9) + spots(a, 12, -54, 27, -20, 9, 0.9) }) +
    [-1, 1].map((k) => a.solid(tube([[k * 9, -46], [k * 9.6, -34], [k * 8.6, -22]], [6, 5.4, 5]), k < 0 ? FUR : '#df9634', { w: 2.4, sh: DEEP, inside: dots([[k * 10, -42], [k * 8, -36], [k * 11, -31]], 2.4, SPOT) }) + p(`M${k * 8.6 - 7} -23Q${k * 8.6} -29 ${k * 8.6 + 7} -23Q${k * 8.6 + 8} -18.6 ${k * 8.6} -18.6Q${k * 8.6 - 8} -18.6 ${k * 8.6 - 7} -23Z`, PALE, 2)).join('') + at(0, -72, 1.16, -3, catHead(a, 'proud'));
  const cap = a.solid('M-14 0C-16 -12 -9 -18 0 -18C9 -18 16 -12 14 0Q0 -4 -14 0Z', '#23307a', { w: 2.2, hi: '#8fa0f0', inside: ln('M0 -18V-3M-8 -16Q-10 -8 -9 -2M8 -16Q10 -8 9 -2', 1, '#0f1740') }) + p('M-15 -1Q0 -7 15 -1Q18 5 11 4Q0 0 -11 4Q-18 5 -15 -1Z', '#1a2466', 2) + p('M0 -13l1.6 3.2l3.4 .5l-2.5 2.4l.6 3.4l-3.1 -1.7l-3.1 1.7l.6 -3.4l-2.5 -2.4l3.4 -.5Z', C.gold, 0.7);
  const whistle = at(1, -58, 0.9, 0, ln('M-3 0L2 6', 1.4, C.red) + c(4, 5, 4, C.gold, 1.6) + p('M-5 0H4V4H-5Z', C.gold, 1.4) + c(4.4, 5, 1.4, INK));
  const toot = ln('M189 72l7 -4M190 78h8M189 84l7 4', 3.4) + ln('M189 72l7 -4M190 78h8M189 84l7 4', 1.7, C.gold);
  const climber = person(a, { x: 223, y: 92, s: 0.82, line: 2.5, cloth: '#a7bbe6', legs: '#7c93c8', shoe: '#2b2140', belly: 0.8, skin: C.skin[1], hair: 'bald', stache: 'handlebar', eyes: 'wide', mouth: 'shout', brow: 2, turn: -0.6, look: [-1, 1.2], tilt: 8, feet: [[-13, -18], [-15, -4]], toes: [-1, -1], arms: { l: [-19, -72, 'fist'], r: [-15, -46, 'fist'] } });
  const pat = [[0, mv()], [300, mv()], [420, mv(0, 0, -9)], [540, mv(0, 0, 4)], [660, mv(0, 0, -9)], [780, mv(0, 0, 4)], [900, mv()], [T, mv()]];
  const css = motion(T, {
    egl: { origin: [-12.5, -57], stops: pat },
    egh: { stops: during(0, 700) },
    egh1: { stops: during(700, 1080) },
    egh2: { stops: during(1080) },
    egw: { stops: [[0, 'opacity:1;' + mv()], [1090, 'opacity:1;' + mv()], [1130, 'opacity:1;' + mv(0, -3)], [1180, 'opacity:1;' + mv()], [1330, 'opacity:1;' + mv(0, 3)], [1450, 'opacity:1;' + mv(24, -42)], [1456, 'opacity:0;' + mv(24, -42)], [T, 'opacity:0;' + mv(24, -42)]] },
    ebub: { origin: [188, 66], stops: [[0, mv()], [300, mv(0, 0, 0, 1.2)], [600, mv(0, 0, 0, 0.9)], [900, mv(0, 0, 0, 1.3)], [1060, 'opacity:1;' + mv(0, 0, 0, 1.5)], [1080, 'opacity:0;' + mv(0, 0, 0, 1.8)], [T, 'opacity:0;' + mv()]] },
    ec: { stops: during(0, 420) },
    ec1: { stops: during(420) },
    ebeast: { stops: [[0, 'opacity:1;' + mv()], [1560, 'opacity:1;' + mv()], [1640, 'opacity:1;' + mv(-5, 2)], [1780, 'opacity:1;' + mv(52, -34)], [1786, 'opacity:0;' + mv(52, -34)], [T, 'opacity:0;' + mv(52, -34)]] },
    eboss: { origin: [0, -22], stops: [[0, 'opacity:0;' + mv()], [1774, 'opacity:0;' + mv()], [1780, 'opacity:1;' + mv(0, 0, 0, [1.14, 0.8])], [1880, 'opacity:1;' + mv(0, 0, 0, [0.94, 1.08])], [1980, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
    ecap: { origin: [0, -90], stops: [[0, 'opacity:0;' + mv(26, -40, 40)], [1450, 'opacity:0;' + mv(26, -40, 40)], [1456, 'opacity:1;' + mv(26, -36, 60)], [1700, 'opacity:1;' + mv(14, -46, 200)], [2040, 'opacity:1;' + mv(0, 2, 360)], [2120, 'opacity:1;' + mv(0, -3, 354)], [2200, 'opacity:1;' + mv(0, 0, 354)], [T, 'opacity:1;' + mv(0, 0, 354)]] },
    eclimb: { origin: [210, 60], ease: 'linear', stops: [[0, 'opacity:0'], [1444, 'opacity:0'], [1450, 'opacity:1;' + mv(0, 10)], [1540, 'opacity:1;' + mv(0, -6)], ...list(9, (i) => [1620 + i * 110, 'opacity:1;' + mv(i % 2 ? -0.7 : 0.7, 0)])] },
    ewh: { stops: during(2140) },
    etoot: { origin: [187, 78], stops: [[0, 'opacity:0'], [2240, 'opacity:0'], [2250, 'opacity:1;' + mv(0, 0, 0, 0.5)], [2360, 'opacity:1;' + mv(0, 0, 0, 1.2)], [2480, 'opacity:1;' + mv(0, 0, 0, 0.9)], [T, 'opacity:1;' + mv(0, 0, 0, 1.1)]] },
    etorch: { origin: [192, 103], stops: [[0, mv()], [1340, mv()], [1460, mv(3, -12, 90)], [1640, mv(5, 24, 248)], [T, mv(5, 24, 248)]] },
    epet: { origin: [97, 34], stops: [[0, mv()], [1780, mv()], [1860, mv(0, -7)], [1950, mv()], [T, mv()]] },
  });
  a.joke(q.back + q.villa + `<g class="epet">${q.pet}</g>` + q.wall + q.ground + q.lamp + q.moth + q.chair + q.stool + q.arms +
    `<g class="ebeast">${q.cat(q.beast.tail + q.beast.body)}${q.cat(at(...NECK, `<g class="ec">${catHead(a)}</g><g class="ec1">${catHead(a, 'purr')}</g>`))}</g><g class="egw">${q.sleeper}</g>` + q.bubble + seat(`<g class="eboss">${boss}</g>`) + seat(`<g class="ecap">${at(0, -88, 1.25, 0, cap)}</g><g class="ewh">${whistle}</g>`) +
    `<g class="eclimb">${climber}</g><g class="etoot">${toot}</g><g class="etorch">${q.torch}</g>`, css);
}
