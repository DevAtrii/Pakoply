// Jinnah Super: a cafe table after sunset. The food is hot, the light is perfect, and nobody is allowed to touch anything.
import { Art, C, INK, arm, at, c, coarse, dark, dots, during, e, light, ln, mix, motion, mv, n, p, person, poly, r, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));

function picture(egg = false) {
  const a = new Art('islamabad-jinnah-super', 19);
  // --- the market behind them, all windows lit
  let shops = r(0, 0, 240, 112, a.fade([[0, '#141a52'], [0.5, '#3a2f86'], [1, '#7a3f8a']])) + dots(list(22, () => [a.between(2, 238), a.between(2, 20)]), 1, '#fff6d0');
  shops += p('M-2 26H78V112H-2ZM78 18H162V112H78ZM162 28H242V112H162Z', '#2a3a7a', 1.6) + p('M-2 26H78V32H-2ZM78 18H162V25H78ZM162 28H242V34H162Z', '#4a5fb0', 1.2);
  const awning = (x, y, w, one, two) => p(`M${x} ${y}H${x + w}L${x + w + 4} ${y + 10}H${x - 4}Z`, one, 1.6) + list(Math.floor(w / 12), (i) => p(`M${x + 6 + i * 12} ${y}h6l${n(((i + 0.5) / (w / 12)) * 8 - 3.4)} 10h-6.4Z`, two)).join('') + p(`M${x - 4} ${y + 10}` + 'q3 4.4 6 0'.repeat(Math.round((w + 8) / 6)) + 'Z', two, 1.1);
  const windowOf = (x, y, w, h, inner) => p(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, a.fade([[0, '#fff3b8'], [1, '#ffb85a']]), 1.8) + inner + ln(`M${x + 3} ${y + h - 4}L${x + 10} ${y + 4}`, 1.4, '#fff', { opacity: 0.7 });
  // boutique: a bridal dress with more presence than the customers
  shops += windowOf(4, 50, 32, 46, p('M20 58C16 58 15 64 17 68L13 74Q8 90 6 96H34Q32 90 27 74L23 68C25 64 24 58 20 58Z', C.red, 1.4) + ln('M13 78q7 3 14 0M10 86q10 4 20 0', 1.2, C.gold, { 'stroke-dasharray': '1.4 1.2' }) + ln('M17 64q3 3 6 0', 1, C.gold) + c(20, 54.6, 2.6, '#f0e0d0', 1)) + windowOf(42, 50, 30, 46, ln('M46 56H70', 1.2) + [[49, C.blue], [57, C.green], [65, C.pink]].map(([x, col]) => p(`M${x - 3} 58h6l1.6 5l-1.6 .6l1 16h-8l1 -16l-1.6 -.6Z`, col, 1) + ln(`M${x - 3} 76h6`, 0.8, C.gold)).join('') + p('M44 88h26v8h-26Z', '#8a4a22', 1) + p('M47 88q1 -5 6 -4l1 4ZM58 88q1 -5 6 -4l1 4Z', C.gold, 0.8)) + awning(2, 40, 72, C.pink, '#fff3da');
  // bookshop: a cat-sized reader
  shops += windowOf(84, 46, 72, 40, [54, 66, 78].map((y, j) => ln(`M85 ${y}H155`, 1.6, '#8a4a22') + times(16, (i) => { const h = 6 + ((i * 7 + j * 5) % 4); return p(`M${86.4 + i * 4.3} ${y - 0.8}v${-h}h3.4v${h}Z`, [C.red, C.teal, C.gold, C.green, '#7a45b0', '#fff', C.blue][(i * 3 + j) % 7], 0.6); })).join('')) + awning(82, 35, 76, C.teal, '#fff3da');
  // toys and balloons
  shops += windowOf(168, 52, 34, 44, p('M176 92C172 84 176 78 182 80C184 74 192 74 194 80C199 78 202 84 197 92Z', '#b8763a', 1.3) + c(186.4, 82, 6, '#c98a4a', 1.3) + dots([[184.4, 81], [188.6, 81]], 1.4, INK) + e(186.6, 84.4, 2, 1.4, '#fff3da', 0.7) + ln('M172 62q6 6 12 0t14 0', 1, C.red) + c(174, 68, 4, C.blue, 1) + ln('M174 72q-2 6 0 12', 0.7)) + windowOf(207, 52, 34, 44, p('M212 94V78h7v16ZM221 94V70h7v24ZM230 94V80h7v14Z', C.teal, 1) + p('M212 82h7v4h-7ZM221 76h7v4h-7ZM230 84h7v4h-7Z', '#fff') + p('M214 78v-3h3v3ZM223 70v-3h3v3ZM232 80v-3h3v3Z', C.gold, 0.8)) + awning(166, 42, 76, C.gold, C.red);
  // two trees, gift-wrapped in lights
  const tree = (x) => ln(`M${x} 112V66M${x} 74l-7 -12M${x} 72l8 -12`, 6) + ln(`M${x} 112V66M${x} 74l-7 -12M${x} 72l8 -12`, 3.6, '#7a4a3a') + ln(times(6, (i) => `M${x - 2.6} ${106 - i * 6.6}l5 -3`), 1.4, '#ffe27a') + a.solid(tufts([[x - 17, 58], [x - 19, 42], [x - 8, 32], [x + 8, 31], [x + 19, 42], [x + 17, 58], [x, 63]], 6, 2.6), '#2f8a5a', { w: 1.9, sh: '#155a4a', hi: '#7be08a', dy: -3, dx: 2 }) + dots(list(12, (i) => [x - 13 + ((i * 11) % 27), 38 + ((i * 7) % 20)]), 3.4, '#ffe27a') + dots(list(12, (i) => [x - 13 + ((i * 11) % 27), 38 + ((i * 7) % 20)]), 1.4, '#fff');
  shops += tree(163);
  const strings = [['M-4 6Q60 34 124 8T244 12', 0], ['M-4 26Q50 8 120 26T244 34', 1]].map(([d]) => ln(d, 1.1)).join('') + [[14, 13.4, C.gold], [34, 18.6, C.pink], [54, 20.6, C.green], [74, 20, C.gold], [94, 16.8, C.red], [114, 11.4, C.blue], [136, 5, C.gold], [176, 0.4, C.pink], [206, 4, C.green], [228, 8.6, C.gold], [10, 23, C.blue], [210, 34, C.red], [186, 33, C.gold]].map(([x, y, col]) => c(x, y + 3, 7, a.glow([[0, light(col, 0.4), 0.8], [1, col, 0]])) + p(`M${x - 1.2} ${y}h2.4v1.8q1.8 2 1.8 3.4q0 2.6 -3 2.6t-3 -2.6q0 -1.4 1.8 -3.4Z`, light(col, 0.35), 0.9)).join('');

  // --- the waiter, who has been standing here since the first photo
  const waiter = person(a, { x: 121, y: 92, s: 0.74, line: 2.3, cloth: '#fff', legs: '#26283a', vest: '#2a2c44', skin: C.skin[3], hair: 'quiff', stache: 'thin', turn: 0, look: [0, 0.6], eyes: 'narrow', mouth: 'flat', brow: 2, tilt: -5, ...(egg && { cls: 'jw', moods: [{ eyes: 'happy', mouth: 'grin', tilt: 0 }] }), arms: { l: [-16, -34, 'fist'], r: [18, -34, 'fist'] } }) + at(121, 92, 0.74, 0, p('M-6 -65L0 -61.4L-6 -58ZM6 -65L0 -61.4L6 -58Z', C.red, 1.4));

  // --- marble table, seen from where the food would see it
  const top = 'M2 124C6 100 58 88 120 88S234 100 238 124C238 150 184 164 120 164S2 150 2 124Z';
  const table = r(-2, 108, 244, 76, '#4a2f7a') + p(times(7, (i) => `M${-20 + i * 44} 184L${n(24 + i * 30)} 108h15L${n(2 + i * 44)} 184Z`), '#5d3d92') + p('M2 124C2 150 58 164 120 164S238 150 238 124V136C236 164 184 184 120 184S4 164 2 136Z', '#a35a2a', 2.6) + a.solid(top, '#e9f6ee', { w: 3, sh: '#a8cfc0', hi: '#fff', dy: -5, dx: 0, inside: ln('M10 118Q34 108 50 118T92 104M60 156Q84 138 104 150T150 142T200 150M150 96Q176 108 196 102T234 120M20 138Q40 132 52 142', 2.6, '#8fc4a8', { opacity: 0.55 }) + ln('M30 104Q52 112 70 98M120 160Q140 152 160 158M196 140Q212 132 226 136', 1, '#5fa486', { opacity: 0.6 }) });

  // --- dinner
  const plate = (x, y, w) => e(x, y + 1.4, w, w * 0.34, '#8fb8a8') + e(x, y, w, w * 0.34, '#fff', 2) + e(x, y - 0.4, w * 0.72, w * 0.22, '#dcebf4', 0.8, '#9ab4c4') + ln(`M${x - w + 3} ${y}q1 -3 5 -4`, 1, C.pink);
  const crumbs = (x, y) => dots([[x - 7, y - 1], [x - 2, y + 1.6], [x + 5, y - 0.6], [x + 1, y - 2.4], [x + 8, y + 1.4]], 1.7, '#c98a3a');
  const burger = at(72, 121, 1.1, 0, p('M-15 -2H15Q15 4 9 4H-9Q-15 4 -15 -2Z', '#e09a40', 2) + p('M-17 -4Q-13 -8 -9 -4T-1 -4T7 -4T16 -5L15 -1H-16Z', '#5fc84a', 1.4) + p('M-15 -11H15Q17 -8 15 -5H-15Q-17 -8 -15 -11Z', '#6d3218', 1.8) + p('M-15 -11H15L9 -11L6 -5L2 -11H-6L-10 -7L-13 -11Z', '#ffd23a', 1) + p('M-14 -14H14Q15 -12 14 -11H-14Q-15 -12 -14 -14Z', C.red, 1.2) + a.solid('M-16 -14C-17 -26 -8 -31 0 -31S17 -26 16 -14Q0 -11 -16 -14Z', '#f0a848', { w: 2.2, sh: '#b8662a', hi: '#ffdf9a', dx: -3, dy: -3, inside: dots([[-8, -24], [-2, -27], [5, -25], [9, -20], [-4, -20], [2, -21]], 2.2, '#fff6d8') }) + ln('M0 -30V-41', 1.6) + p('M0 -42L11 -39L0 -35Z', C.green, 1.2) + ln('M-6 -45q-3 -4 0 -7t0 -7M7 -45q-3 -4 0 -7', 1.6, '#fff', { opacity: 0.75 }));
  const fries = at(149, 122, 1, 0, times(9, (i) => p(`M${-10 + i * 2.4} -8l${n((i - 4) * 0.9)} ${-14 - ((i * 5) % 4) * 2.4}h3.2l${n(-(i - 4) * 0.5)} 16Z`, i % 2 ? '#ffd84a' : '#ffc42a', 1.1)) + p('M-13 -12Q0 -6 13 -12L10 5H-10Z', C.red, 2) + p('M5 -9Q10 -10 13 -12L10 5H4Z', '#9c1f2c') + c(-2, -2, 4.4, '#fff3da', 0.9) + ln('M-4 -2q2 2.6 4 0', 0.9) + dots([[-3.6, -3.4], [-0.4, -3.4]], 1.1, INK));
  const chai = at(200, 131, 1, 0, e(0, 1, 13, 4, '#fff', 1.6) + p('M-8 -11H8Q8 0 3 1H-3Q-8 0 -8 -11Z', '#2f8fd8', 1.8) + ln('M8 -9q6 1 0 6', 2) + e(0, -11, 8, 2.6, '#c98a4a', 1.4) + p('M-4.4 -11Q-2 -12.6 0 -11.4Q2 -12.6 4.4 -11Q2 -9.6 0 -10.6Q-2 -9.6 -4.4 -11Z', '#fff3da'));
  const glassBody = (fill) => p('M-15 -44H15L8 -14Q4 -9 2.4 -8V-3L10 0H-10L-2.4 -3V-8Q-4 -9 -8 -14Z', fill, 2.2);
  const scoop = (x, y, s, col, lit) => a.solid(tufts([[x - 11 * s, y + 5], [x - 12 * s, y - 3], [x - 6 * s, y - 11 * s], [x + 6 * s, y - 11 * s], [x + 12 * s, y - 3], [x + 11 * s, y + 5], [x, y + 7]], 6, 1.4), col, { w: 2, sh: dark(col, 0.35), hi: lit, dy: -3, dx: -3 });
  const sundae = at(118, 128, 1, 0, p('M12 -78L20 -46L16 -45L8 -77Z', C.red, 1.6) + ln('M12 -72l3 -1M13.6 -66l3 -1M15 -60l3 -1', 1.6, '#fff') + scoop(-7, -50, 0.92, '#ff9ac0', '#ffd8e8') + scoop(8, -50, 0.92, '#8fdc9a', '#d8ffd8') + scoop(0, -62, 1, '#fff3da', '#fff') + p('M-10 -64Q-9 -74 0 -74T10 -64Q8 -58 6.6 -62Q4 -55 2 -61Q-1 -54 -3.6 -61Q-6 -57 -10 -64Z', '#6d3218', 1.4) + c(0, -76, 3.6, C.red, 1.4) + ln('M0 -79q1 -5 6 -6', 1.2, '#2f7a3a') + p('M-15 -72L-9 -58L-5 -60L-7 -75Z', '#e0a55c', 1.3) + ln('M-13 -70l5 -2M-11.6 -66l5 -2', 0.7, '#8a4a22') + glassBody('#ffb8d4') + p('M-13 -34H12.6L10 -24H-10.6Z', '#fff3da') + p('M-10.6 -24H10L7.6 -14H-8Z', '#8fdc9a') + ln('M-11 -40L-6 -17', 2, '#fff', { opacity: 0.85 }) + glassBody(null) + dots([[-4, -65], [5, -67], [-8, -52], [9, -53], [3, -46]], 1.6, C.blue));
  const empty = at(118, 128, 1, 0, glassBody('#d8f0f4') + ln('M-11 -40L-6 -17', 2, '#fff') + p('M-7 -17H7Q4 -10 2 -9H-2Q-5 -10 -7 -17Z', '#ff9ac0', 0.8) + ln('M4 -40L12 -66', 3.4) + ln('M4 -40L12 -66', 1.6, '#dfe5ea') + e(13, -69, 3, 4.4, '#dfe5ea', 1.4));
  const plates = plate(72, 124, 25) + plate(149, 126, 19) + e(118, 128, 18, 5, '#fff', 1.8);

  // --- the photographer
  const phone = at(92, 64, 1, 20, p('M-9 -20C-11 -28 -5 -26 -4 -22H4C5 -26 11 -28 9 -20V14Q9 17 6 17H-6Q-9 17 -9 14Z', '#ff8ac0', 2.4) + p('M-6.4 -17H2.4V-4H-6.4Z', '#2b2140', 1.4) + c(-3.4, -13.4, 2.2, '#7fc8f0', 0.9) + c(-3.4, -7.8, 2.2, '#7fc8f0', 0.9) + dots([[0.8, -13.6]], 2.4, '#fff3a8') + p('M0 4C-3 1 -6 5 0 10C6 5 3 1 0 4Z', C.red, 1) + dots([[-4, 13], [4, 13]], 1.4, '#fff'));
  const girl = person(a, { x: 44, y: 150, s: 1.1, line: 3.2, feet: null, lady: 1, dupatta: '#ffb52a', cloth: '#7a45b0', print: a.pattern(11, 11, p('M3 1.6q1.8 2 0 4q-1.8 -2 0 -4Z', '#ffd0e8') + c(8.4, 8, 1, '#ffe27a')), skin: C.skin[4], turn: 0.55, look: [1, 0.3], eyes: 'open', mouth: 'smile', brow: 1.4, glasses: 'clear', rim: '#2b2140', ...(egg && { cls: 'jg', moods: [{ eyes: 'happy', mouth: 'grin' }, { eyes: 'wide', mouth: 'shout', look: [0.8, 1], brow: -2 }] }), arms: { l: [20, -72, 'fist', { bend: 1 }], r: [42, -86, 'fist', { bangles: [C.gold, C.pink] }] } });
  // --- and the brother, who was promised dinner
  const fork = ln('M0 6V-14', 3.6) + ln('M0 6V-14', 1.6, '#e8edf2') + ln('M-3.6 -24V-17Q-3.6 -14 0 -14T3.6 -17V-24M0 -24V-15', 3.4) + ln('M-3.6 -24V-17Q-3.6 -14 0 -14T3.6 -17V-24M0 -24V-15', 1.5, '#e8edf2');
  const spoon = ln('M0 6V-14', 3.6) + ln('M0 6V-14', 1.6, '#e8edf2') + e(0, -19, 4, 5.6, '#e8edf2', 1.6);
  const mouthful = [1.06, 1.18, 1.34];
  const brother = person(a, { x: 190, y: 148, s: 1.04, line: 3, feet: null, belly: 1, cloth: '#2f9ad8', skin: C.skin[4], hair: 'curly', turn: -0.4, look: [-1.3, 0.8], eyes: 'open', mouth: 'sad', brow: -3, ...(egg && { cls: 'jb', moods: mouthful.map((_, i) => ({ turn: 0, look: [[-1.4, -0.4], [1.2, -0.8], [0, -1]][i], eyes: 'wide', mouth: 'none', brow: -2 - i })) }) });
  const sleeves = at(190, 148, 1.04, 0, ['l', 'r'].map((k) => arm(a, [k === 'l' ? -12.5 : 12.5, -56], k === 'l' ? [-19, -36] : [23, -36], { cloth: '#2f9ad8', skin: C.skin[4], lw: 1.8, bare: 1 })).join('')) + at(163, 106, 1.1, -10, fork) + at(223, 106, 1.1, 12, spoon) + dots([[165, 110], [167, 112], [220, 109], [218, 111]], 4.4, INK) + dots([[165, 110], [167, 112], [220, 109], [218, 111]], 2.6, C.skin[4]);
  const bib = at(190, 148, 1.04, 0, p('M-10 -66Q0 -59 10 -66L13 -42Q0 -34 -13 -42Z', '#fff', 2.2) + ln('M-9 -46Q0 -41 9 -46', 1.4, C.red) + p('M-3 -56q3 -4 6 0q-3 4 -6 0ZM3 -56l3 -2v4Z', C.teal, 0.8));
  const drool = p('M183 75q3.6 6 0 9q-3.6 -3 0 -9Z', '#9fe0ff', 1.3);
  return { a, shops, strings, waiter, table, plates, burger, fries, chai, sundae, empty, crumbs, phone, girl, brother, sleeves, bib, drool };
}

export function painting() {
  const q = picture();
  q.a.save(q.shops + q.strings + q.waiter + q.girl + q.brother + q.bib + q.drool + q.table + q.sleeves + q.plates + q.sundae + q.burger + q.fries + q.chai + q.phone);
}

/** The joke: three photos, three flashes, and after every flash the table is a little lighter. */
export function joke() {
  const q = picture(true), { a } = q, T = 2600, F = [470, 960, 1450], skin = C.skin[4];
  // whatever left the table went here
  const cheeks = (k, extra) => at(190, 64.6, 1.04, 0, c(-9 - k * 0.6, 7, 5.6 + k * 0.62, skin, 1.9) + c(9 + k * 0.6, 7, 5.6 + k * 0.62, dark(skin, 0.1), 1.9) + e(0, 8, 9 + k * 0.5, 6.4, skin) + e(-10 - k * 0.7, 8, 3 + k * 0.2, 2 + k * 0.14, '#e2603f', 0, INK, { opacity: 0.5 }) + e(10 + k * 0.7, 8, 3 + k * 0.2, 2 + k * 0.14, '#e2603f', 0, INK, { opacity: 0.5 }) + ln(`M${n(-14 - k)} ${n(3 - k * 0.2)}q2 -3 5 -3`, 1.4, '#fff', { opacity: 0.7 }) + ln('M-3 9q3 -2.4 6 0', 1.8) + extra);
  const stages = [
    cheeks(3, ln('M2 8L10 14', 4) + ln('M2 8L10 14', 2.2, '#ffd84a')),
    cheeks(8, p('M-4 10q4 -3 8 0q1 4 -2 4q-2 -2 -3 0q-3 0 -3 -4Z', '#5fc84a', 1.1) + dots([[-8, 15], [9, 13], [12, 1]], 1.8, '#c98a3a')),
    cheeks(15, p('M-7 7Q-4 3 0 5.4Q4 3 7 7Q3 9.6 0 8Q-3 9.6 -7 7Z', '#ff9ac0', 1) + ln('M1 10Q5 17 12 16', 1.6, '#2f7a3a') + dots([[-14, 14], [15, 13]], 1.8, C.blue)),
  ];
  const bill = at(141, 62, 1, 0, p('M-8 0H8V64Q8 70 2 70Q-3 70 -3 66Q-3 63 0 63H-8Z', '#fffdf4', 2.2) + ln(times(10, (i) => `M-5 ${6 + i * 5.6}h${4 + (i * 3) % 4}M3 ${6 + i * 5.6}h2.6`), 1.2, '#5a6480') + ln('M-5 60h10', 2, C.red));
  const snap = (t) => [[t - 130, mv()], [t - 60, mv(0, -2, -4)], [t, mv(0, 2, 2)], [t + 90, mv()]];
  const css = motion(T, {
    jph: { origin: [92, 64], stops: [[0, mv()], ...F.flatMap(snap), [1700, mv()], [1840, mv(-8, 22, -26)], [T, mv(-8, 22, -26)]] },
    jflash: { stops: [[0, 'opacity:0'], ...F.flatMap((t) => [[t - 10, 'opacity:0'], [t, 'opacity:.92'], [t + 60, 'opacity:.92'], [t + 230, 'opacity:0']]), [T, 'opacity:0']] },
    jfr: { stops: during(0, F[0] + 20) }, jbu: { stops: during(0, F[1] + 20) }, jsu: { stops: during(0, F[2] + 20) },
    jfrx: { stops: during(F[0] + 20) }, jbux: { stops: during(F[1] + 20) }, jsux: { stops: during(F[2] + 20) },
    jbh: { stops: during(0, F[0] + 20) }, jbh1: { stops: during(F[0] + 20, F[1] + 20) }, jbh2: { stops: during(F[1] + 20, F[2] + 20) }, jbh3: { stops: during(F[2] + 20) },
    jc1: { stops: during(F[0] + 20, F[1] + 20) }, jc2: { stops: during(F[1] + 20, F[2] + 20) }, jc3: { stops: during(F[2] + 20) },
    jgh: { stops: during(0, F[0] + 20) }, jgh1: { stops: during(F[0] + 20, 1720) }, jgh2: { stops: during(1720) },
    jwh: { stops: during(0, 2010) }, jwh1: { stops: during(2010) },
    jgr: { origin: [12.5, -57], stops: [[0, mv()], [1700, mv()], [1840, mv(-12, 6, 30)], [T, mv(-12, 6, 30)]] },
    jbill: { origin: [141, 62], stops: [[0, 'opacity:0;' + mv(0, 0, 0, [1, 0.05])], [2010, 'opacity:0;' + mv(0, 0, 0, [1, 0.05])], [2020, 'opacity:1;' + mv(0, 0, 0, [1, 0.1])], [2220, 'opacity:1;' + mv(0, 0, 0, [1, 1.07])], [2310, 'opacity:1;' + mv(0, 0, 0, [1, 0.97])], [2390, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
  });
  a.joke(q.shops + q.strings + q.waiter + q.girl + q.brother + q.bib + `<g class="jbh">${q.drool}</g>` + stages.map((x, i) => `<g class="jc${i + 1}">${x}</g>`).join('') + q.table + q.sleeves + q.plates +
    `<g class="jsu">${q.sundae}</g><g class="jsux">${q.empty}</g><g class="jbu">${q.burger}</g><g class="jbux">${q.crumbs(72, 124)}${ln('M66 124L78 120', 1.6)}${p('M78 120l9 -5l1 7Z', C.green, 1.2)}</g><g class="jfr">${q.fries}</g><g class="jfrx">${q.crumbs(149, 126)}</g>` + q.chai + `<g class="jbill">${bill}</g><g class="jph">${q.phone}</g>` + r(0, 0, 240, 180, '#fffdf0', 0, INK, { class: 'jflash' }), css);
}
