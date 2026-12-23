// Five Faisalabad places: parks, food, a mall and the stadium. Run: node tools/art/faisalabad-c.mjs [part of a name]
import { C, INK, arm, at, c, cloud, curve, dark, dots, e, g, head, light, limb, ln, mass, motion, n, p, poly, r, small, times, tube, tufts } from './kit-b.mjs';
import { OFF, ON, Picture, blades, cls, crow, deer, dogHead, dogLeap, dogSit, dress, drops, elbow, fan, figure, floodlight, flyer, foodPlate, footwear, from, leaves, list, neon, palm, parrot, peaHead, plateHat, rose, swapHead, tf, until, xy } from './kit-f.mjs';

const wanted = process.argv[2] ?? '';

// ===== Gatwala Park: a family picnic in the forest, a peacock behind Dada and crows at the food =====
function gatwala(egg = false) {
  const a = new Picture('faisalabad-gatwala-park', 21);
  // --- a bright glade with sunbeams, far trees and the lake
  let back = r(0, 0, 240, 130, a.fade([[0, '#fff3a6'], [0.45, '#e2f59a'], [1, '#a9de7c']]));
  back += p('M0 52Q8 30 20 40Q28 20 44 34Q54 18 70 32Q84 22 96 36Q112 24 128 38Q146 22 160 34Q174 20 190 34Q206 22 218 36Q230 26 240 38V100H0Z', '#c3e68a') + p('M0 66Q10 48 24 58Q36 44 50 56Q66 44 78 58Q98 48 112 60Q132 46 150 58Q166 46 180 58Q196 46 212 58Q226 48 240 60V100H0Z', '#9fd47c');
  back += ln('M30 58V92M52 56V92M74 58V92M170 58V90M190 58V90M206 58V90M222 60V90', 2.2, '#84b868') + ln('M30 70l-6 -7M52 68l6 -8M190 70l6 -8M206 72l-6 -8', 1.2, '#84b868');
  // the lake with a swan boat
  back += p('M0 88H240V104H0Z', '#8fdcd8') + ln('M6 92h20M34 95h14M8 99h26M196 92h18M222 95h14M202 99h26M176 96h12', 1, '#e6fbf4') + p('M0 86H60L52 89H0ZM184 86H240V89H192Z', '#6bbf62');
  back += p(times(5, (i) => `M${-20 + i * 34} -4L${n(-4 + i * 34)} -4L${n(70 + i * 40)} 126L${n(34 + i * 40)} 126Z`), '#fffbd0', 0, INK, { opacity: 0.42 });
  // --- the clearing
  let ground = p('M-2 104Q40 98 84 102T170 100T242 104V182H-2Z', '#6cc04a', 1.2) + p('M-2 112Q50 106 110 110T242 110V182H-2Z', '#4fae46') + p('M-2 140Q60 132 120 136T242 134V182H-2Z', '#3b9645');
  const busy = (x, y) => (x > 34 && x < 208 && y > 120 && y < 170) || (x > 62 && x < 180 && y < 121) || (x > 30 && x < 64 && y < 160);
  ground += blades(a, 2, 236, 108, 118, 26, '#a5e06a', 3.4, 0.9, busy) + blades(a, 2, 236, 124, 177, 64, '#8ad658', 4.6, 1.1, busy) + blades(a, 2, 236, 122, 177, 44, '#1f6f3d', 4, 1, busy);
  ground += mass(p([[18, 124, 13], [60, 110, 11], [96, 116, 12], [178, 112, 12], [226, 128, 10], [16, 150, 12], [228, 172, 13], [70, 176, 15], [150, 175, 16]].map(([x, y, w]) => `M${x - w} ${y}Q${x - w * 0.5} ${y - 4} ${x} ${y - 3}T${x + w} ${y}Q${x + w * 0.4} ${y + 4} ${x} ${y + 3}T${x - w} ${y}Z`).join(''), '#c8f07a', 0, INK, { opacity: 0.4 }));
  const squirrel = at(17, 90, 0.9, 0, p('M4 2C13 4 16 -6 11 -12C8 -16 5 -13 8 -9C10 -5 7 -1 3 -2Z', '#c9743a', 1.3) + a.solid('M-5 3C-8 -4 -5 -9 -3 -11C-7 -13 -8 -18 -3 -20L-3 -23L0 -20.6C4 -19 4 -14 1 -11C5 -7 6 -1 4 3Z', '#d98a4a', { w: 1.4, inside: ln('M4 -10L4 2M1.6 -12L1.4 2', 0.9, '#6b3a1a') + p('M-5 2C-6 -4 -4 -8 -2 -9L0 -4L-1 3Z', '#ffe6c0') }) + c(-3.6, -16.6, 1.1, INK) + p('M-9 -5L-6 -11L-2 -5Q-6 -3.4 -9 -5Z', '#ffb03c', 1) + ln('M1 -9q-2 2 -4 1.4', 1.1));
  const daisy = a.stamp(dots([[0, -2.4], [2.3, -0.7], [1.4, 2], [-1.4, 2], [-2.3, -0.7]], 2.6, '#fff') + c(0, 0, 1.4, C.gold, 0.4));
  ground += [[14, 116], [30, 111], [226, 118], [212, 113], [8, 170], [232, 160], [222, 173], [24, 176], [96, 108], [158, 107]].map(([x, y], i) => daisy(x, y, i > 4 ? 1.1 : 0.8)).join('');

  // --- big trees close by
  const bark = (pts, half, col) => a.solid(tube(pts, half), col, { w: 2.6, sh: dark(col, 0.42), hi: light(col, 0.4), dx: -4, inside: ln(times(9, (i) => { const y = 8 + i * 12, x = pts[1][0]; return `M${n(x - 5 + (i % 3) * 4)} ${y}q1.6 4 -.4 8M${n(x + 3 - (i % 2) * 5)} ${y + 5}q-1.4 3 .4 6`; }), 1.1, dark(col, 0.5)) });
  let trees = bark([[8, -8], [12, 40], [9, 90], [2, 126]], [9, 9, 10, 14], '#b8794a') + bark([[236, -8], [229, 44], [231, 90], [240, 122]], [8, 8, 9, 13], '#a96c45') + limb([[14, 44], [28, 30], [44, 20]], [4, 3, 2], '#b8794a', 1.8) + limb([[228, 40], [212, 26], [196, 20]], [4, 3, 2], '#a96c45', 1.8);
  trees += ln('M6 112q-8 8 -10 14M12 116q4 6 10 8M230 110q-4 8 -10 11', 2.2, '#7a4a2c');
  const roof = leaves(a, [[-10, -8], [62, -10], [60, 6], [48, 14], [52, 24], [34, 30], [18, 22], [4, 34], [-10, 26]], '#2f9d4b', { count: 26 }) + leaves(a, [[250, -10], [184, -10], [180, 6], [192, 13], [190, 24], [208, 28], [222, 20], [238, 32], [250, 26]], '#38a94e', { count: 24 }) + leaves(a, [[60, -12], [186, -12], [178, 2], [160, 6], [146, 1], [128, 7], [108, 2], [90, 8], [74, 3]], '#52b64a', { count: 22, step: 6, out: 2.4 });

  // --- the star behind Dada
  const FAN = [121, 86];
  const plumage = at(...FAN, 1, 0, fan(a, 63, { from: -205, to: 25 }));
  const neck = at(150, 100, [-0.86, 0.86], -14, peaHead(a));

  // --- the printed bed sheet from the mills
  const print = a.pattern(20, 14, r(0, 0, 20, 14, '#fff6e2') + p('M0 0H10V7H0ZM10 7H20V14H10Z', '#ff6a5a') + dots([[5, 3.5], [15, 10.5]], 3.4, '#ffd84a') + dots([[5, 3.5], [15, 10.5]], 1.4, '#c2203a') + p('M15 1.4l1.6 2.1l-1.6 2.1l-1.6 -2.1ZM5 8.4l1.6 2.1l-1.6 2.1l-1.6 -2.1Z', C.blue));
  const sheetD = 'M50 124L196 122Q206 122 212 128L230 164Q200 170 170 166T112 168T54 167T10 164L36 130Q42 124 50 124Z';
  const sheet = a.solid(sheetD, '#fff6e2', { w: 2.6, inside: `<path d="${sheetD}" fill="${print}"/>` + ln(sheetD, 9, '#2a5bd7') + ln(sheetD, 6.4, '#ffd84a', { 'stroke-dasharray': '.1 7' }) + ln('M60 128Q84 140 74 164M178 126Q164 142 178 164M118 146Q122 156 116 166', 1.1, '#c98a7a') + ln('M58 128Q82 140 72 164M180 126Q167 142 181 164', 0.9, '#fff') });

  // --- lunch
  const roti = a.stamp(e(0, 0, 11, 4, '#f2c98a', 1.3) + e(-1, -0.6, 8.6, 2.6, '#ffe3b0') + dots([[-5, -0.6], [-1, 0.8], [3, -1.2], [6, 0.6], [-2, -1.6]], 1.3, '#a4602c'));
  const samosa = a.stamp(p('M-6 3L0 -7L6.4 3Q0 5.6 -6 3Z', '#e79a3c', 1.4) + p('M1 -5L6.4 3Q3 4.6 1 4.4Z', '#b56a1e') + ln('M-4.6 2.6Q0 4 5 2.6M-1.6 -2l1 1.6M-2.6 .4l1 .8', 0.7, '#ffdf9a'));
  const mango = a.stamp(p('M-5 2C-7 -4 -1 -8 4 -5.4C9 -3 7 4 1 5C-2 5.4 -4 4.6 -5 2Z', '#ffc21f', 1.4) + p('M4 -5.4C9 -3 7 4 1 5C5 2 5.6 -2 4 -5.4Z', '#ef7d1a') + e(-1.6, -2, 1.6, 2.2, '#fff0a0') + ln('M2.6 -6q1 -2 2.6 -2', 1.2, '#2f7d3a'));
  const pot = (lid = true) => a.solid('M-17 -13C-21 -2 -16 6 0 6.4C16 6 21 -2 17 -13Z', '#c3ced9', { w: 2.4, hi: '#fff', inside: ln('M-19 -5Q0 1 19 -5M-18 -1Q0 5 18 -1', 0.9, '#7d8ea3') + p('M-13 -11Q-16 -2 -10 3L-7 3.6Q-12 -3 -9.4 -11Z', '#fff') }) + e(0, -13, 18, 4.6, '#e6edf4', 2) + e(0, -13.4, 14.6, 3, '#7a3a1c', 0.8) + (lid ? p('M-13.6 -14Q-10 -20 -5 -19Q-2 -24 3 -21.6Q9 -22 10 -18Q14 -17 13.6 -14Q0 -9.4 -13.6 -14Z', '#ffcf54', 1.4) + ln('M-9 -15.4l3 -2M-3 -17l2 -2.6M3 -16l3 -1.6M8 -15l2 -1.6M-6 -14l3 1M1 -14.4l3 .8', 1.2, '#fff6d6') + dots([[-6, -16.6], [1, -18.6], [6, -16]], 1.8, '#d5461f') + p('M-3 -19q3 -4 6 -1l-1 3q-3 1 -5 -2Z', '#a4501f', 1) : '');
  const tiffin = times(3, (i) => p(`M-8 ${-1 - i * 8}v-7.4h16v7.4q-8 2.6 -16 0Z`, ['#ff8a3c', '#4fc3b4', '#ffd23f'][i], 1.5) + ln(`M-5.6 ${-6 - i * 8}v3.6`, 1.4, '#fff')) + p('M-8 -25Q0 -30 8 -25Q0 -22 -8 -25Z', '#fff3da', 1.3) + ln('M-9.6 -1V-27Q0 -35 9.6 -27V-1', 1.5, '#5d6b7c');
  const flask = p('M-6 0V-24Q-6 -28 -3 -29H3Q6 -28 6 -24V0Q0 2.4 -6 0Z', '#e4382b', 1.8) + p('M2.6 1.2Q5 .6 6 0V-24Q6 -28 3 -29L1.6 -28.8Q3 -14 2.6 1.2Z', '#97203c') + p('M-4.6 -29V-35H4.6V-29Q0 -27.6 -4.6 -29Z', '#fff3da', 1.5) + dots([[-1.4, -16], [-3, -13], [.2, -13], [-1.4, -10]], 2.8, C.gold) + dots([[-1.4, -13]], 2, '#fff') + ln('M-4 -25v5', 1.2, '#ff9c8c');
  const plate = a.stamp(e(0, 0, 13, 4.6, '#fff', 1.5) + e(0, -0.2, 9.6, 3, '#d9ecf5', 0.7, '#6aa9d0') + ln('M-11 .4Q0 4.4 11 .4', 0.8, C.blue, { 'stroke-dasharray': '1.4 1.4' }));
  const salad = plate(0, 0) + dots([[-5, -1], [-1, 0], [3, -1]], 4.4, '#d8322c') + dots([[-5, -1], [-1, 0], [3, -1]], 2, '#ff9a7a') + dots([[-3, -2.4], [1.4, -2.2], [6, -0.6]], 4, '#8fd06a') + dots([[-3, -2.4], [1.4, -2.2], [6, -0.6]], 2.2, '#e8f8c0');

  // --- family
  const dots1 = a.pattern(9, 9, dots([[2, 2], [6.5, 6.5]], 2, '#ffe27a') + dots([[6.5, 2], [2, 6.5]], 1.2, '#fff'));
  const cup = p('M-6 -10H6L4.4 2Q0 3.8 -4.4 2Z', '#2a7be0', 1.5) + p('M2 -10H6L4.4 2L2.4 2.7Z', '#1b3f9c') + dots([[-2.6, -5], [0.6, -3], [-1.4, -1]], 2, '#ffd84a') + e(0, -10, 6, 2, '#a8622c', 1.3);
  const dada = figure(a, { s: 0.86, line: 2.4, feet: 'sit', hat: 'pagri', hatColor: '#ff8f2e', cloth: '#fffaf0', legs: '#e6eaf6', vest: '#8a2b52', beard: 'full', beardColor: '#f1eee6', hairColor: '#cfcad6', stache: 'thick', stacheColor: '#fffdf6', eyes: 'happy', mouth: 'smile', arms: { l: [-23, -28], r: [5, -47, 'fist', { held: at(3, -30, 1.35, -6, cup) }] } });
  const CHAPPAL = p('M-4 9C-7 2 -5 -4 -5.6 -9C-5.6 -14 5.6 -14 5.6 -9C5 -4 7 2 4 9Q0 12 -4 9Z', '#ffd23f', 1.7) + p('M-5 -4Q0 -10 5 -4L4 -1Q0 -6 -4 -1Z', C.pink, 1.3) + ln('M0 -9v3', 1.4) + ln('M-2.6 6Q0 8 2.6 6', 0.9, '#b8860b');
  const mother = figure(a, { cls: egg ? 'gpm' : undefined, x: 47, y: 154, s: 0.92, line: 2.4, lady: 1, dupatta: '#ff7a2a', cloth: '#7a35b8', print: dots1, legs: '#ffd84a', skin: C.skin[2], turn: 0.5, look: [1, 0], eyes: 'wide', mouth: 'shout', brow: 3, arms: { l: [-24, -90, 'fist', { bangles: [C.gold, C.red, C.gold], held: at(-26, -103, 1.15, -24, egg ? cls('gphold', CHAPPAL) : CHAPPAL) }], r: [27, -52, 'point', { bangles: [C.gold, C.red, C.gold] }] } });
  const son = figure(a, { x: 193, y: 157, s: 0.6, line: 2, kid: 1, hair: 'curly', cloth: '#2aa7d8', legs: '#274a94', hem: -26, turn: -0.4, look: [-1, 0.4], eyes: 'wide', mouth: 'ooh', skin: C.skin[2], arms: { l: [-22, -72, 'open'], r: [22, -66, 'open'] } });
  const cap = at(-23, -32, [-1.4, 1.4], -10, p('M-9 3C-10 -9 8 -10 9 2Q0 5 -9 3Z', C.red, 1.6) + p('M7 1Q16 -1 18 3Q12 6 6 4Z', C.gold, 1.5) + ln('M0 -6v9M-5 -4q-1 4 0 7M5 -5q1 4 1 7', 0.8, '#ffb4a0'));
  const doe = at(214, 104, 0.92, 0, deer(a, { chew: cap }));
  return { a, back, ground, trees: trees + squirrel, roof, plumage, neck, sheet, sheetD, print, roti, samosa, mango, pot, tiffin, flask, plate, salad, cup, dada, mother, son, doe, CHAPPAL };
}
const PERCH = { bend: [50, 25, 0.9, 1], bough: [205, 24, 0.72, -1], pot: [79, 113, 0.8, 1], tin: [176, 103.4, 0.86, -1], front: [150, 160, 0.8, 1] };
const sit = (stamp, [x, y, s, way]) => stamp(x, y, [s * way, s]);
const rotiBite = p('M17 -19Q27 -26 34 -17Q35 -7 25 -7Q17 -9 17 -19Z', '#f2c98a', 1.6) + p('M19 -18Q27 -23 32 -16Q32 -10 25 -9.4Q19 -12 19 -18Z', '#ffe3b0') + dots([[23, -17], [28, -14], [24, -12], [29, -18]], 1.6, '#a4602c');
const onPlate = (q) => at(98, 152, 1, 0, q.salad) + q.roti(130, 158) + q.roti(131, 155.6) + q.roti(129, 153.4) + q.samosa(160, 152) + q.samosa(170, 154) + q.samosa(165, 147) + q.mango(68, 156) + q.mango(78, 159) + q.mango(74, 151);
if ('faisalabad-gatwala-park'.includes(wanted)) {
  const q = gatwala(), { a } = q;
  const plain = crow(a), thief = crow(a, { beak: rotiBite }), prof = crow(a, { shades: true });
  a.save(q.back + q.trees + q.ground + q.plumage + q.doe + q.neck + q.roof + sit(thief, PERCH.bend) + sit(plain, PERCH.bough) +
    q.sheet + at(78, 131, 0.95, 0, q.pot()) + at(171, 131, 0.95, 0, q.tiffin) + at(155, 133, 0.86, 0, q.flask) + at(121, 142, 1, 0, q.dada) +
    sit(prof, PERCH.pot) + sit(plain, PERCH.tin) + q.mother + q.son + onPlate(q) + sit(plain, PERCH.front));
}
// The joke: the crows do not take the food. They take the whole bed sheet, with Dada on it, and he does not spill a drop.
if ('faisalabad-gatwala-park-egg'.includes(wanted)) {
  const END = 2600, LIFT = 900, UP = 51;
  const q = gatwala(true), { a } = q;
  const plain = crow(a), thief = crow(a, { beak: rotiBite }), prof = crow(a, { shades: true }), air = flyer(a);
  // four crows, one for each corner: [corner x, y, size, facing, perch it comes from]
  const team = [[63, 98, 0.8, 1, 'pot'], [181, 98, 0.8, -1, 'bough'], [40, 111, 1, 1, 'bend'], [203, 111, 1, -1, 'tin']];
  const wingCss = (up, down, beats) => ({ origin: [0, 0], ease: 'ease-in-out', stops: [[0, tf(0, 0, up)], ...list(beats, (i) => [560 + i * 145, tf(0, 0, i % 2 ? up : down, i % 2 ? 1 : [1, 0.5])]), [END, tf(0, 0, up)]] });
  const css = {
    gpw: wingCss(6, -62, 13), gpv: wingCss(-8, -70, 13),
    gplift: { stops: [[0, tf()], [LIFT, tf()], [1010, tf(0, 5)], [1300, tf(0, -26)], [1420, tf(-3, -22)], [1760, tf(2, -UP - 5)], [1960, tf(-2, -UP + 1)], [2200, tf(1, -UP - 3)], [END, tf(0, -UP)]] },
    gprock: { origin: [121, 60], stops: [[0, tf()], [LIFT, tf()], [1200, tf(0, 0, -4)], [1500, tf(0, 0, 4)], [1800, tf(0, 0, -3)], [2100, tf(0, 0, 2)], [2350, tf(0, 0, -1)], [END, tf()]] },
    gpg: until(LIFT, END), gpf: from(LIFT, END), gpp: until(560, END), gpc: from(560, END),
    gpfan: { origin: [121, 98], stops: [[0, 'transform:none'], [1080, 'transform:none'], [1180, 'transform:scale(1.05)'], [1330, 'transform:scale(.3,.55)'], [1360, 'transform:scale(.06,.3)'], [END, 'transform:scale(.06,.3)']] },
    gpfo: until(1360, END), gpbird: from(1300, END),
    gpml: { origin: [-12.5, -57], stops: [[0, tf()], [120, tf(0, 0, -14)], [260, tf(0, 0, 6)], [400, tf(0, 0, -14)], [540, tf()], [1380, tf()], [1520, tf(0, 0, -40)], [1640, tf(0, 0, 34)], [1800, tf(0, 0, 18)], [END, tf(0, 0, 22)]] },
    gphold: until(1600, END), gpfly: from(1600, END),
    gpshoe: { ease: 'linear', stops: [[0, tf(40, 66, 0)], [1600, tf(40, 66, 0)], [1750, tf(56, 26, 240)], [1900, tf(78, 2, 480)], [2060, tf(104, 1, 680)], [2180, tf(119, 16, 806)], [2230, tf(119, 18.4, 814)], [END, tf(119, 17, 811)]] },
    gproti: { ease: 'ease-in', stops: [[0, OFF + tf(134, 88)], [1980, OFF + tf(134, 88)], [2000, ON + tf(134, 90)], [2280, ON + tf(122, 113.6, 174)], [2340, ON + tf(122, 110, 178)], [2400, ON + tf(122, 113.6, 174)], [END, ON + tf(122, 113.6, 174)]] },
    gpson: { stops: [[0, tf()], [1000, tf()], [1130, tf(0, -9)], [1260, tf()], [1390, tf(0, -9)], [1520, tf()], [1650, tf(0, -7)], [1780, tf()], [END, tf()]] },
    gphop: { stops: [[0, tf()], [150, tf(0, -3)], [280, tf()], [420, tf(0, -4)], [560, tf()], [END, tf()]] },
    gpdeer: { ease: 'ease-in-out', stops: [[0, tf()], [200, tf(0, 1.4)], [400, tf()], [600, tf(0, 1.4)], [800, tf()], [1200, tf()], [1400, tf(0, 1.4)], [1600, tf()], [1800, tf(0, 1.4)], [2000, tf()], [END, tf()]] },
  };
  const bird1 = ([x, y, s, way, perch], i) => {
    const [px, py] = PERCH[perch], name = `gpk${i}`;
    css[name] = { ease: 'ease-out', stops: [[0, tf(px - x, py - y)], [560, tf(px - x, py - y)], [720, tf((px - x) * 0.5, (py - y) * 0.5 - 10)], [880, tf()], [END, tf()]] };
    const wing = (k, stamp) => `<g transform="translate(${k ? '4 -15' : '-1 -14'})">${cls(k ? 'gpv' : 'gpw', stamp(0, 0))}</g>`;
    return cls(name, at(x, y, [s * way, s], -8, wing(1, air.far) + air.body(0, 0) + wing(0, air.near)));
  };
  // the sheet in the air: its far half behind Dada, its near half in front like a hammock
  const far = p('M40 111Q50 100 63 98Q90 116 121 118Q152 116 181 98Q196 102 203 111Q160 138 121 138Q80 138 40 111Z', '#c94a52', 2.4) + ln('M63 98Q90 116 121 118Q152 116 181 98', 1.6, '#ffd84a');
  const nearD = 'M40 111C62 128 92 135 121 135C150 135 180 128 203 111C190 146 158 158 121 158C84 158 52 146 40 111Z';
  const near = a.solid(nearD, '#fff6e2', { w: 2.8, sh: '#c98a9a', inside: `<path d="${nearD}" fill="${q.print}"/>` + p('M121 158C158 158 190 146 203 111C196 122 180 146 121 149C92 149 60 142 48 126C62 150 92 158 121 158Z', '#7a1f5a', 0, INK, { opacity: 0.28 }) + ln('M40 111C62 128 92 135 121 135C150 135 180 128 203 111', 8, '#2a5bd7') + ln('M40 111C62 128 92 135 121 135C150 135 180 128 203 111', 5.6, '#ffd84a', { 'stroke-dasharray': '.1 7' }) + ln('M46 118Q70 138 84 154M196 118Q172 138 158 154', 1.2, '#b06a7a') });
  const tassels = ln('M60 142l-3 9M82 152l-2 9M103 157l-1 9M121 158v9M140 157l1 9M161 152l2 9M182 142l3 9', 3.4) + ln('M60 142l-3 9M82 152l-2 9M103 157l-1 9M121 158v9M140 157l1 9M161 152l2 9M182 142l3 9', 1.8, '#ffd84a');
  // the peacock with its fan shut, flat with surprise
  const shut = at(138, 160, 0.92, 0, p('M0 -14C18 -22 44 -18 70 -4C78 2 76 9 66 9C40 10 14 8 0 2Z', '#1a9a78', 2.6) + p('M4 -2C24 4 48 6 72 4C74 8 70 9 66 9C40 10 14 8 0 2Z', '#0d5e63') + dots([[20, -8], [32, -10], [44, -7], [56, -2], [28, 0], [41, 2], [66, 3]], 7, '#d8b32c') + dots([[20, -8], [32, -10], [44, -7], [56, -2], [28, 0], [41, 2], [66, 3]], 4.6, '#22c3c9') + dots([[20, -8], [32, -10], [44, -7], [56, -2], [28, 0], [41, 2], [66, 3]], 2.2, '#1b2a8c') +
    ln('M-6 4V14M4 5V14M-10 14h7M0 14h7', 2, '#b98a4a') + p('M-20 -10C-16 -22 0 -24 12 -16C22 -8 14 7 -2 7C-14 7 -22 0 -20 -10Z', '#2456d8', 2.4) + p('M-2 -14C8 -18 16 -10 26 -8C18 0 6 2 -2 -4Z', '#c98a4a', 1.4) + ln('M3 -10q8 0 14 3M2 -6q7 2 12 2', 0.9, '#6b3a1a') + at(-12, -4, 1, -10, peaHead(a, { eye: 'wide' })));
  const shoe = (inner) => cls('gpshoe', at(0, 0, 1.06, 0, inner));
  a.save(
    q.back + q.trees + q.ground + cls('gpfo', cls('gpfan', q.plumage + q.neck)) + cls('gpdeer', q.doe) + q.roof +
      cls('gpp', sit(thief, PERCH.bend) + sit(plain, PERCH.bough)) + cls('gpg', q.sheet) + cls('gpbird', shut) +
      cls('gplift', cls('gprock', cls('gpf', far), cls('gpc', team.slice(0, 2).map((t, i) => bird1(t, i)).join('')), at(78, 131, 0.95, 0, q.pot()) + at(171, 131, 0.95, 0, q.tiffin) + at(155, 133, 0.86, 0, q.flask) + at(121, 142, 1, 0, q.dada),
        cls('gpp', cls('gphop', sit(prof, PERCH.pot) + sit(plain, PERCH.tin))), cls('gpf', near + tassels))) +
      cls('gplift', cls('gprock', cls('gpc', team.slice(2).map((t, i) => bird1(t, i + 2)).join('')))) +
      cls('gproti', q.roti(0, 0)) + q.mother + cls('gpson', q.son) + cls('gpg', onPlate(q) + sit(plain, PERCH.front)) + cls('gpfly', shoe(q.CHAPPAL)),
    motion(END, css),
  );
}

// ===== Jinnah Garden: the early-morning laughing club, a gardener who is not amused, and one long hose =====
function garden(egg = false) {
  const a = new Picture('faisalabad-jinnah-garden', 8);
  // --- pink winter dawn, mist lying in the trees
  let back = r(0, 0, 240, 120, a.fade([[0, '#ff8fa8'], [0.4, '#ffc2a0'], [0.8, '#fff0c0']])) + c(40, 36, 25, '#fff2c0', 0, INK, { opacity: 0.45 }) + c(40, 36, 17, '#fff6d0', 1.4, '#ff9a5a') + cloud(a, 92, 14, 0.52, '#fff0f2', '#c26aa8') + cloud(a, 196, 20, 0.44, '#fff0f2', '#c26aa8') + cloud(a, 20, 12, 0.34, '#fff0f2', '#c26aa8');
  const tota = parrot(a);
  back += tota(127, 15, 0.62, -10) + tota(114, 21, 0.5, -10) + tota(158, 12, 0.5, -10);
  back += mass(p('M0 74Q14 56 30 66Q44 50 62 64Q80 52 98 66Q120 50 140 64Q160 50 178 64Q196 52 212 64Q228 54 240 62V120H0Z', '#d9a0c8') + p('M0 86Q18 72 36 82Q56 70 74 82Q96 72 116 82Q140 70 160 82Q184 72 204 82Q224 72 240 80V120H0Z', '#a88ac0'), 2);
  back += palm(a, 74, 92, 48, 0.72, '#b98ab0', '#9a86c4', 0.9, -3) + palm(a, 192, 92, 54, 0.8, '#b98ab0', '#9a86c4', 0.9, 4);
  back += p('M-4 84Q40 78 80 85T170 83T244 86V92Q200 96 150 91T60 93T-4 92Z', '#fff4ea', 0, INK, { opacity: 0.6 });
  const dawn = back;
  // the old bandstand
  const post = (x) => `M${x} 104V58h4v46Z`;
  back = p('M112 58H170V104H112Z', '#7a4a9a', 0, INK, { opacity: 0.35 }) + p(post(110) + post(124) + post(154) + post(168), '#fff3da', 1.2) + ln('M112 62q8 -7 14 0M128 62q14 -10 28 0M158 62q8 -7 12 0', 1.6, '#fff3da') + p('M104 58H178L174 51H108Z', '#fff3da', 1.6) + a.solid('M102 52C116 46 132 38 138 24H144C150 38 166 46 180 52Q141 57 102 52Z', '#e4483b', { w: 2.2, hi: '#ff9a7a', inside: ln('M116 53Q134 42 140 24M128 54Q138 42 141 24M154 54Q144 42 142 24M166 53Q148 42 143 24', 1, '#8e1f3a') + ln('M102 50Q141 57 180 50', 2, C.gold, { 'stroke-dasharray': '.1 4' }) }) + ln('M141 24V15', 1.6) + p('M141 15l8 2.4l-8 2.6Z', C.gold, 0.9) + c(141, 24, 2.2, C.gold, 1);
  back += p('M108 104H174V98H108Z', '#ffe2b8', 1.4) + ln(times(16, (i) => `M${110 + i * 4} 98v6`), 0.8, '#b87a5a');
  // clipped hedge and peacock-shaped topiary
  const hedge = 'M-4 110V97Q4 92 12 97Q20 92 28 97Q36 92 44 97Q52 92 60 97Q68 92 76 97Q84 92 92 97Q100 92 108 97Q116 100 124 97Q132 92 140 97Q148 92 156 97Q164 92 172 97Q180 92 188 97Q196 92 204 97Q212 92 220 97Q228 92 236 97L244 97V114H-4Z';
  back += a.solid(hedge, '#3aa055', { w: 1.8, sh: '#1f6b4a', dy: -3, dx: 0, inside: mass(dots(list(46, () => [a.between(0, 240), a.between(97, 112)]), 2, '#8fdc7a')) + dots(list(20, (i) => [6 + i * 12.2, 99 + (i % 3) * 4]), 3.4, '#ff6f9a') + dots(list(20, (i) => [6 + i * 12.2, 99 + (i % 3) * 4]), 1.3, '#fff3c0') });
  // --- lawn with dew, mown in stripes, and the brick edge of the rose bed
  let lawn = p('M-2 111H242V182H-2Z', '#7fce5a', 1.4) + mass(p(times(6, (i) => `M${-60 + i * 56} 182L${20 + i * 38} 112h19L${-30 + i * 56} 182Z`), '#97dd6a'), 2) + blades(a, 2, 238, 118, 148, 30, '#4aa850', 3.6, 1) + mass(dots(list(34, () => [a.between(4, 236), a.between(114, 148)]), 1.3, '#f4fff0'));
  lawn += p('M150 128Q176 121 204 126Q214 129 200 133Q172 137 152 133Q144 131 150 128ZM34 150Q60 143 92 148Q100 152 84 155Q54 158 34 154ZM80 154Q104 146 138 151Q146 155 130 158Q100 161 80 158Z', '#3f9a4e', 0, INK, { opacity: 0.55 });
  const front = p('M-2 182V160Q30 153 62 160T126 159T190 160T242 157V182Z', '#8a4a2e', 1.6) + mass(dots(list(40, () => [a.between(2, 238), a.between(164, 180)]), 1.6, '#c98052')) + ln('M-2 160Q30 153 62 160T126 159T190 160T242 157', 7.6) + ln('M-2 160Q30 153 62 160T126 159T190 160T242 157', 5.2, '#f0785a') + ln('M-2 160Q30 153 62 160T126 159T190 160T242 157', 5.2, '#fff0d8', { 'stroke-dasharray': '8 8', 'stroke-linecap': 'butt' });
  const [red, pink, gold, white] = ['#e4283f', '#ff6fa8', '#ffb52e', '#fff1e6'].map((col) => rose(a, col));
  const bed = [[8, 164, 1], [30, 160, 1.1], [53, 166, 1.1], [78, 162, 1], [101, 167, 1.15], [126, 163, 1.05], [150, 167, 1.15], [174, 162, 1.1], [198, 167, 1.15], [222, 162, 1.1], [238, 168, 1], [18, 176, 1.2], [42, 177, 1.1], [66, 178, 1.2], [90, 178, 1.1], [114, 179, 1.2], [139, 178, 1.15], [163, 179, 1.2], [187, 178, 1.1], [211, 178, 1.2], [232, 180, 1.1]].map(([x, y, s], i) => [red, white, pink, gold, red, pink, white][(i * 3) % 7](x, y, s, (i % 3) * 14 - 14)).join('') + at(163, 158, 0.8, 0, p('M-8 0Q-10 -3 -7 -4Q-2 -3 4 -3Q7 -6 9 -6Q12 -5 10 0Z', '#ffd9a0', 1.3) + c(-1, -6, 5, '#b5653a', 1.4) + ln('M-1 -6q-2 -2 0 -3q3 0 2.6 3q-1 3 -4 2', 1, '#ffd9a0') + ln('M9 -6l1 -4M11 -5l3 -3', 1) + ln('M7 -5.6q2 -1.4 4 .4', 1.4, C.red));

  // --- the hose, from the tap on the left all the way round to the gardener
  const HOSE = 'M18 138C30 150 40 153 58 151C82 148 96 156 116 154C140 152 150 144 170 148C192 152 206 148 214 136C218 126 206 120 196 121';
  const hose = ln(HOSE, 6.4) + ln(HOSE, 3.8, '#26b0a0') + ln(HOSE, 1, '#b8f5e4', { 'stroke-dasharray': '6 5' });
  const tap = p('M12 156V126H18V156Z', '#8fa0b0', 1.6) + p('M10 126V120H22Q27 120 27 126V131H21V127H10Z', '#c3ced9', 1.6) + ln('M13 119V116M8 115H18', 2.6) + ln('M8 115H18', 1.4, C.red) + p('M24 132q2 3 0 4.4q-2 -1.4 0 -4.4Z', '#bfeffc', 0.7);

  // --- the club
  const up = (k, x = 21, y = -95) => [k * x, y, 'open', { turnHand: k * 8 }];
  const stripe = (sides, col, w = 1.4) => ln(sides.map(([k, x, y]) => { const f = [k * 12.5, -57], t = [k * x, y], m = elbow(f, t); return `M${xy([f[0] + k * 1.6, f[1] + 1])}Q${xy(m)} ${xy([t[0] + (m[0] - t[0]) * 0.2, t[1] + (m[1] - t[1]) * 0.2])}`; }).join(''), w, col);
  const joggers = { shoe: '#fff' };
  const club = [
    { x: 55, y: 150, s: 0.9, line: 2.2, cloth: '#fffaf0', legs: '#f1ecf6', vest: '#b0386a', hair: 'bald', hairColor: '#8d8794', glasses: 'clear', stache: 'thick', stacheColor: '#b8b2bd', turn: 0.3, skin: C.skin[2], shoe: '#e4382b', hem: -22, arms: { l: up(-1, 20, -96), r: up(1, 23, -92) } },
    { x: 104, y: 154, s: 1.1, line: 2.7, cloth: '#2a5bd7', legs: '#2a5bd7', belly: 0.9, stache: 'handlebar', hem: -28, turn: 0.15, skin: C.skin[0], ...joggers, arms: { l: up(-1, 22, -94), r: up(1, 22, -94) } },
    { x: 146, y: 147, s: 0.78, line: 2.1, cloth: '#ff9a2e', legs: '#5a3a8a', belly: 0.5, hair: 'curly', beard: 'full', turn: -0.2, skin: C.skin[3], hem: -24, ...joggers, arms: { l: up(-1, 20, -92), r: up(1, 21, -96) } },
  ];
  const extra = [
    '',
    p('M-3 -65L0 -61L3 -65L2 -28H-2Z', '#fff', 0.9) + ln('M0 -61V-29', 0.9) + stripe([[-1, 22, -94], [1, 22, -94]], '#fff', 1.6) + p('M-13.4 -89Q0 -95.4 13.4 -89L13.6 -93.4Q0 -100 -13.6 -93.4Z', C.red, 1.7) + ln('M-12 -91.4Q0 -97.4 12 -91.4', 0.8, '#fff') + ln('M-9 -63Q-6 -48 1 -46M9 -63Q8 -50 3 -46', 1, C.gold) + p('M-2 -47h6l2 3a3 3 0 0 1 -5 2.4Z', C.gold, 1.1) + ln('M-16 -38l5 6M17 -38l-5 6M-13 -26L-14 -8M13 -26L14 -8', 1.6, '#fff') + p('M7 -54l1.6 -3l1.6 3l3 .4l-2.2 2.2l.6 3l-3 -1.6l-3 1.6l.6 -3l-2.2 -2.2Z', C.gold, 0.8),
    p('M-13 -64Q0 -56 13 -64L14 -58Q0 -50 -14 -58ZM5 -57L13 -58L14 -38L6 -37Z', '#28a765', 1.5) + ln('M7 -52l6 -1M7 -47l6 -1M7 -42l6.6 -1M-10 -60Q0 -54 10 -60', 1, '#fff') + dots([[-14, -28], [-9, -27], [-4, -26.4], [1, -26.4], [6, -26.6], [11, -27.4], [15, -28]], 2.6, '#8e2a4a'),
  ];
  const men = club.map((o, i) => dress(figure(a, { eyes: 'happy', mouth: 'shout', ...o, cls: egg ? `jg${i}` : undefined }), extra[i]));
  const laugh = ln('M70 47q-4 -5 -2 -11M65 45q-3 -4 -1.6 -8M139 47q4 -5 2 -11M144 45q3 -4 1.6 -8M25 63q-4 -4 -2.6 -9M20 61q-2.4 -3 -1.4 -6', 1.8, '#fff');

  // --- the gardener
  const maaliLook = { hat: 'pagri', hatColor: '#ff5a96', stache: 'handlebar', cloth: '#8fae6a', skin: C.skin[3], line: 2.2 };
  const nozzle = p('M-2 -3.4H9L15 -2.4V2.4L9 3.4H-2Z', C.gold, 1.6) + ln('M9 -3.4V3.4', 1.1);
  const scarf = p('M-14 -63Q-6 -67 -5 -62L-6 -34L-15 -35Q-13 -50 -14 -63Z', '#e4483b', 1.8) + ln('M-12.6 -58l6.6 .6M-13 -50l6.6 .6M-13.4 -42l6.6 .6M-10 -63L-10.6 -35', 1.1, '#fff3da');
  const MAALI = { x: 200, y: 154, s: 0.86 };
  const maali = figure(a, { ...maaliLook, ...MAALI, legs: '#fff3da', turn: -0.6, eyes: 'narrow', look: [-1, -0.2], brow: 3, mouth: 'flat', hem: -24, cls: egg ? 'jgm' : undefined, arms: { l: [-24, -47, 'fist', { held: at(-28, -47, [-1.2, 1.2], 24, egg ? cls('jgn', nozzle) : nozzle) }], r: [18, -38] } }).replace(/<\/g>$/, `${scarf}</g>`);
  const arc = p('M160 106C148 104 139 122 136 164H149C148 136 152 114 160 112Z', '#8fdcf6', 1.6) + ln('M157 108.4C149 109 143 126 141 160M157 111C152 113 147 132 146 160', 1.2, '#fff') + drops([[130, 148, 1, -30], [155, 147, 1, 30], [133, 137, 0.8, -20], [153, 136, 0.7, 20]]);
  // the garden cat has joined the class
  const cat = at(80, 152, 0.82, 0, ln('M7 -3Q15 -3 14 -11Q13 -15 16 -17', 4.6) + ln('M7 -3Q15 -3 14 -11Q13 -15 16 -17', 2.6, '#f4a04a') + ln('M-4 -13L-9 -25M4 -13L9 -25', 6) + ln('M-4 -13L-9 -25M4 -13L9 -25', 3.8, '#f4a04a') + a.solid('M-6 0C-9 -6 -7 -14 -4 -17H4C7 -14 9 -6 6 0Q0 2.4 -6 0Z', '#f4a04a', { w: 1.7, inside: p('M-3 1C-5 -4 -3 -10 0 -10C3 -10 5 -4 3 1Z', '#ffe9c8') + ln('M6 -12l-3 1M7 -8l-3 .6M-7 -10l3 1', 1.2, '#b8602a') }) + p('M-8 -26L-7.4 -17Q0 -12 7.4 -17L8 -26L4 -23Q0 -24 -4 -23Z', '#f4a04a', 1.7) + ln('M-5 -19.6q1.6 -2 3 0M2 -19.6q1.6 -2 3 0', 1.1) + p('M-2.4 -17.4H2.4Q2 -14 0 -14Q-2 -14 -2.4 -17.4Z', '#6d1220', 0.8) + ln('M0 -23.4v2M-2.4 -23v1.6M2.4 -23v1.6', 0.9, '#b8602a') + dots([[-9.4, -26], [9.4, -26]], 2, '#ffe9c8'));
  // three mynas who copy everything
  const myna = a.stamp(ln('M-1 0v3M2 0v3', 1, '#f0a020') + p('M-5 -10C-10 -13 -12 -17 -12 -20C-7 -19 -3 -15 -2 -11ZM5 -10C10 -13 12 -17 12 -20C7 -19 3 -15 2 -11Z', '#5a3a2a', 1.1) + p('M-10 -18q2 4 5 5M10 -18q-2 4 -5 5', null, 1.4, '#fff') + p('M-6 -6C-7 -12 -5 -16 0 -16C5 -16 7 -12 6 -6C5 0 -5 0 -6 -6Z', '#6e4830', 1.3) + p('M-3.6 -3Q0 -9 3.6 -3Q0 1 -3.6 -3Z', '#e8c9a0') + c(0, -15, 5, '#2b1c26', 1.2) + p('M-1.8 -14.6L0 -9.6L1.8 -14.6Q0 -16 -1.8 -14.6Z', '#ffb52e', 0.8) + ln('M-3.6 -16q1 -1.6 2 0M1.6 -16q1 -1.6 2 0', 1.1, '#ffe27a'));
  return { a, dawn, back, lawn, front, bed, hose, HOSE, tap, men, club, extra, laugh, cat, maali, maaliLook, MAALI, nozzle, arc, myna };
}
if ('faisalabad-jinnah-garden'.includes(wanted)) {
  const q = garden(), { a } = q;
  const trees = palm(a, 13, 118, 92, 1.25, '#b9824a', '#2f9a55', 1.8, 4) + palm(a, 229, 116, 84, 1.2, '#b9824a', '#2f9a55', 1.8, -4);
  a.save(q.dawn + q.back + trees + q.lawn + q.myna(177, 47, 0.62) + q.myna(166, 45, 0.62) + q.tap + q.hose + q.men[2] + q.maali + q.arc + q.men[0] + q.cat + q.men[1] + q.laugh + q.front + q.bed);
}
// The joke: one jump too many lands on the hose. When it comes free, the garden gets the fountain it always wanted.
if ('faisalabad-jinnah-garden-egg'.includes(wanted)) {
  const END = 2600, LAND = 620, FREE = 1480, HIT = 1680, DRY = 2160;
  const q = garden(true), { a } = q;
  const trees = palm(a, 13, 118, 92, 1.25, '#b9824a', '#2f9a55', 1.8, 4) + palm(a, 229, 116, 84, 1.2, '#b9824a', '#2f9a55', 1.8, -4);
  const css = { jgarc: until(LAND + 40, END), jgpuff: from(HIT, END), jgold: until(HIT, END) };
  // soaked heads: cheeks full of water
  const soaked = q.club.map((o, i) => {
    const cheek = (k) => c(k * 9.4, 7.4, 5.2, o.skin, 1.5) + p(`M${k * 9.4 - 2} 5.4q1.4 -2 3.4 -1.4`, null, 1.1, light(o.skin, 0.6));
    const wet = head(a, { ...o, eyes: 'wide', mouth: 'ooh', brow: 0, look: [0, 0.5], lw: o.line / o.s / 1.6 }) + cheek(-1) + cheek(1) + drops([[-13, -10, 1.1], [14, -6, 1.2], [-6, -19, 1, 20], [8, -21, 1, -20]]);
    return cls('jgpuff', at(0, -80, 1, 0, wet));
  });
  const men = q.men.map((m, i) => cls(`jgb${i}`, swapHead(m, `jg${i}`, soaked[i])));
  const beat = (count, step, f) => list(count, (i) => [i * step, f(i)]);
  for (const [i, late] of [[0, 40], [1, 0], [2, 70]]) {
    css[`jg${i}h`] = { stops: [[0, ON + tf()], ...beat(7, 210, (k) => ON + tf(0, k % 2 ? -2.4 : 0, k % 2 ? 3 : -3)), [HIT - 10, ON + tf()], [HIT, OFF + tf()], [END, OFF + tf()]] };
    for (const [arm, way] of [['l', 1], ['r', -1]]) css[`jg${i}${arm}`] = { origin: [way * -12.5, -57], stops: [[0, tf()], ...beat(8, 200, (k) => tf(0, 0, k % 2 ? way * 13 : way * -5)), [HIT, tf(0, 0, way * -14)], [HIT + 200, tf(0, 0, way * 10)], [DRY, tf()], [END, tf()]] };
    if (i !== 1) css[`jgb${i}`] = { origin: [q.club[i].x, 150], stops: [[0, tf()], [120 + late, tf(0, -3)], [240 + late, tf()], [360 + late, tf(0, -3)], [480 + late, tf()], [HIT, tf()], [HIT + 60, tf(-3, 0, -5)], [HIT + 220, tf(-1, 0, -2)], [DRY, tf()], [END, tf()]] };
  }
  css.jgb1 = { origin: [104, 154], stops: [[0, tf()], [140, tf(0, -4)], [260, tf()], [360, tf(0, 0, 0, [1.05, 0.94])], [500, tf(0, -17, 0, [0.96, 1.05])], [LAND, tf(0, 1, 0, [1.08, 0.9])], [720, tf()], [840, tf(0, -2)], [960, tf()], [1080, tf(0, -2)], [1200, tf()], [FREE - 60, tf(0, 0, 0, [1.04, 0.95])], [FREE + 60, tf(0, -9, 0, [0.98, 1.03])], [HIT, tf()], [HIT + 60, tf(-4, 0, -5)], [HIT + 220, tf(-1, 0, -2)], [DRY, tf()], [END, tf()]] };
  // water piles up behind his shoe, then runs for the nozzle
  css.jgbulge = { origin: [0, 0], stops: [[0, OFF + 'transform:scale(.2)'], [LAND, OFF + 'transform:scale(.2)'], [LAND + 30, ON + 'transform:scale(.4)'], [820, ON + 'transform:scale(.8)'], [900, ON + 'transform:scale(.7)'], [1080, ON + 'transform:scale(1.05)'], [1160, ON + 'transform:scale(.95)'], [FREE - 80, ON + 'transform:scale(1.3)'], [FREE, ON + 'transform:scale(1.2)'], [FREE + 10, OFF + 'transform:scale(1)'], [END, OFF + 'transform:scale(1)']] };
  css.jgrun = { ease: 'linear', stops: [[0, OFF + tf(116, 154)], [FREE, OFF + tf(116, 154)], [FREE + 10, ON + tf(116, 154)], [1560, ON + tf(168, 148)], [1640, ON + tf(212, 138)], [HIT, ON + tf(200, 122)], [HIT + 10, OFF + tf(200, 122)], [END, OFF + tf(200, 122)]] };
  const lump = c(0, 0, 8, '#26b0a0', 1.8) + p('M-5 -3Q-3 -6 1 -6', null, 1.6, '#d4fff2');
  // the gardener looks into the nozzle, understands, and points it at the shoe
  const gh = (o) => at(0, -80, 1, o.tilt ?? 0, head(a, { ...q.maaliLook, lw: 1.6, ...o }));
  css.jgmh = until(760, END); css.jgpeer = { ease: 'step-end', stops: [[0, 'opacity:0'], [760, 'opacity:1'], [1200, 'opacity:0'], [END, 'opacity:0']] }; css.jgmad = { ease: 'step-end', stops: [[0, 'opacity:0'], [1200, 'opacity:1'], [DRY - 60, 'opacity:0'], [END, 'opacity:0']] }; css.jghappy = from(DRY - 60, END);
  const maali = swapHead(q.maali, 'jgm', cls('jgpeer', gh({ turn: -0.7, eyes: 'wide', look: [-0.9, 1.4], mouth: 'ooh', tilt: -8 })) + cls('jgmad', gh({ turn: -0.6, eyes: 'wide', look: [-1, 0.2], brow: 4, mouth: 'shout' })) + cls('jghappy', gh({ turn: -0.2, eyes: 'happy', mouth: 'grin', tilt: 6 })));
  css.jgml = { origin: [-12.5, -57], stops: [[0, tf()], [700, tf()], [820, tf(0, 0, 22)], [900, tf(0, 0, 16)], [980, tf(0, 0, 24)], [1060, tf(0, 0, 16)], [1180, tf(0, 0, 22)], [1300, tf(0, 0, 26)], [HIT - 20, tf(0, 0, 26)], [HIT + 40, tf(0, 0, 14)], [HIT + 200, tf(0, 0, 24)], [DRY, tf(0, 0, 20)], [END, tf(0, 0, 4)]] };
  css.jgm1 = { origin: [200, 154], stops: [[0, tf()], [HIT - 20, tf()], [HIT + 40, tf(5, 0, 7)], [DRY, tf(3, 0, 4)], [2260, tf(0, -3)], [2350, tf()], [2440, tf(0, -3)], [2530, tf()], [END, tf()]] };
  // the blast across three faces
  const JET = 'M172 101C160 86 150 78 138 76C122 66 104 64 86 72C74 76 62 74 44 84';
  css.jgjet = { origin: [172, 101], stops: [[0, OFF + 'transform:scale(.05)'], [HIT - 70, OFF + 'transform:scale(.05)'], [HIT - 60, ON + 'transform:scale(.05)'], [HIT + 50, ON + 'transform:scale(1.06)'], [HIT + 160, ON + 'transform:scale(1,.95)'], [HIT + 270, ON + 'transform:scale(1.03,1.03)'], [HIT + 380, ON + 'transform:scale(1)'], [DRY, OFF + 'transform:scale(1)'], [END, OFF + 'transform:scale(1)']] };
  const burst = (x, y, s) => at(x, y, s, 0, p('M0 -20L5 -10L15 -14L12 -4L22 0L12 5L15 14L5 11L0 20L-5 11L-15 14L-12 5L-22 0L-12 -4L-15 -14L-5 -10Z', '#8fdcf6', 1.8) + p('M0 -11L3 -5L9 -7L7 -1L12 1L6 4L7 9L1 6L-4 10L-5 4L-11 2L-7 -2L-8 -8L-3 -6Z', '#fff'));
  const jet = ln(JET, 15) + ln(JET, 11.6, '#8fdcf6') + ln(JET, 2.4, '#fff', { 'stroke-dasharray': '14 7' }) + ln('M168 104C156 92 148 84 134 82C116 74 100 72 84 78', 1.6, '#4fb4dc') + burst(142, 80, 0.85) + burst(104, 68, 1.1) + burst(52, 82, 0.95) + drops([[30, 70, 1.3, -60], [26, 92, 1.1, -100], [76, 48, 1.4, -10], [124, 44, 1.4, 20], [160, 66, 1.2, 40], [90, 98, 1.2, 170], [120, 100, 1.2, 160]]);
  // three new fountains
  const spout = (x, y, d, tips, name, start) => {
    css[name] = { origin: [x, y], stops: [[0, OFF + 'transform:scale(.1)'], [start, OFF + 'transform:scale(.1)'], [start + 10, ON + 'transform:scale(.1)'], [start + 170, ON + 'transform:scale(1.08)'], [start + 260, ON + 'transform:scale(.97)'], [END, ON + 'transform:scale(1)']] };
    return cls(name, ln(d, 6.6) + ln(d, 4.2, '#8fdcf6') + ln(d, 1.2, '#fff') + drops(tips));
  };
  const sp = spout(56, 91, 'M54 92C44 82 30 84 25 112', [[25, 118, 1.2], [20, 111, 0.9, -20], [30, 114, 0.9, 20]], 'jgs0', DRY + 20) +
    spout(104.6, 77, 'M103 78C92 68 78 66 73 90M106 78C117 68 131 66 136 90', [[72, 95, 1.3], [66, 87, 1, -20], [78, 90, 1, 20], [137, 95, 1.3], [131, 90, 1, -20], [142, 87, 1, 20]], 'jgs1', DRY + 90) +
    spout(145, 94, 'M147 95C156 85 166 84 169 108', [[169, 115, 1.2], [164, 110, 0.9, -20], [174, 107, 0.9, 20]], 'jgs2', DRY + 160);
  css.jgy0 = { stops: [[0, tf(177, 47)], [HIT, tf(177, 47)], [2000, tf(177, 47)], [2200, tf(150, 24)], [2380, tf(104, 45)], [END, tf(104, 45)]] };
  css.jgy1 = { stops: [[0, tf(166, 45)], [2060, tf(166, 45)], [2220, tf(110, 14)], [2420, tf(55, 63)], [END, tf(55, 63)]] };
  css.jgcat = { origin: [80, 152], stops: [[0, tf()], [140, tf(0, -3)], [260, tf()], [380, tf(0, -3)], [500, tf()], [LAND, tf()], [820, tf(0, -9)], [900, tf(0, -7)], [1080, tf(0, -13)], [1160, tf(0, -11)], [FREE - 80, tf(0, -17)], [FREE, tf(0, -15)], [FREE + 70, tf(0, 2, 0, [1.12, 0.7])], [FREE + 180, tf()], [END, tf()]] };
  css.jgbow = { stops: [[0, 'opacity:0'], [DRY + 60, 'opacity:0'], [DRY + 320, 'opacity:.85'], [END, 'opacity:.85']] };
  const bow = mass(['#ff4f5e', '#ffa02e', '#ffe34a', '#54c86a', '#3aa0e8', '#8a5ad8'].map((col, i) => ln(`M${-6 + i * 4} 112C${10 + i * 4} ${n(-8 + i * 5)} ${230 - i * 4} ${n(-8 + i * 5)} ${246 - i * 4} 112`, 4.6, col)).join(''));
  css.jglaugh = until(480, END);
  a.save(
    q.dawn + cls('jgbow', bow) + q.back + trees + q.lawn + q.tap + q.hose + cls('jgrun', lump) + men[2] + cls('jgm1', maali) + cls('jgarc', q.arc) + men[0] + at(81, 150, 1.25, 0, cls('jgbulge', lump)) + cls('jgcat', q.cat) + men[1] + cls('jglaugh', q.laugh) +
      sp + cls('jgy0', q.myna(0, 0, 0.72)) + cls('jgy1', q.myna(0, 0, 0.66)) + cls('jgjet', jet) + q.front + q.bed,
    motion(END, css),
  );
}

// ===== D Ground: evening, the dahi bhallay man keeps five plates in the air =====
function dGround(egg = false) {
  const a = new Picture('faisalabad-d-ground', 33);
  // --- blue hour over the shops
  let back = r(0, 0, 240, 130, a.fade([[0, '#1d1760'], [0.45, '#5a2a9a'], [0.8, '#e0508f'], [1, '#ff9a5a']])) + mass(dots(list(26, () => [a.between(60, 182), a.between(2, 44)]), 0.9, '#fff3c0')) + c(192, 16, 13, '#fff3c0', 0, INK, { opacity: 0.25 }) + c(192, 16, 9, '#fff3c0', 1.4, '#ffc04a') + dots([[189, 13], [195, 18], [190, 20]], 3, '#ffdf9a');
  back += cloud(a, 84, 58, 0.34, '#b05ac0', '#4a2a90') + cloud(a, 160, 50, 0.3, '#b05ac0', '#4a2a90');
  // far side of the round market
  back += p('M54 92V72H70V66H84V74H98V64H112V72H126V62H140V73H156V66H170V74H186V92Z', '#6a2f96') + mass(p(list(30, (i) => `M${58 + (i % 15) * 8.6} ${76 + Math.floor(i / 15) * 6}h4v3h-4Z`).join(''), '#ffcf5a')) + p('M50 90H190V106H50Z', '#ffb84a') + mass(p(list(16, (i) => `M${50 + i * 9} 86h9l1 6h-11Z`).filter((_, i) => i % 2).join(''), '#e4382b', 0.6) + p(list(16, (i) => `M${50 + i * 9} 86h9l1 6h-11Z`).filter((_, i) => !(i % 2)).join(''), '#fff3da', 0.6));
  back += mass(list(26, (i) => { const x = 52 + i * 5.4 + (i % 3), y = 101 + (i % 4); return p(`M${x - 2} ${y}q0 -6 2 -6q2 0 2 6Z`, ['#e4382b', '#2a5bd7', '#1fa35a', '#fff3da', '#e5408b'][i % 5]) + dots([[x, y - 7.4]], 3, i % 4 ? '#7a4a30' : '#ffd23f'); }).join(''), 2);
  // round street trees full of little lamps
  const spots = [[-9, -22], [-3, -26], [4, -24], [9, -19], [-7, -15], [0, -18], [6, -13], [-1, -11]];
  const tree = a.stamp(p('M-1.8 0L-1.4 -12H1.4L1.8 0Z', '#7a4a2a', 1) + a.solid(tufts([[-12, -12], [-13, -22], [-5, -31], [6, -31], [13, -22], [12, -12], [0, -8]], 5, 2), '#2a9a7a', { w: 1.5, sh: '#1a4a78', inside: ln('M-8 -26q2 -3 5 -3M-10 -18q0 -3 2 -5M2 -28q4 0 5 3', 1.2, '#8fe8b8') }) + dots(spots, 3, '#a35a1e') + dots(spots, 2, '#ffe88a'));
  back += tree(66, 105, 1.15) + tree(176, 105, 1.15) + tree(90, 102, 0.8) + tree(153, 102, 0.8);
  // --- two bright plazas, one on each side
  const glass = (col) => a.pattern(11, 13, r(0, 0, 11, 13, '#4a1f7a') + p('M1.6 2H9.4V11H1.6Z', col, 0.7) + p('M1.6 2H5V11H1.6Z', light(col, 0.4)) + ln('M5.5 2V11M1.6 7H9.4', 0.6) + p('M1.6 11h7.8v-2q-4 -2 -7.8 0Z', '#c2456a'));
  const plaza = (flip, col, windows, signs) => at(flip ? 240 : 0, 0, [flip ? -1 : 1, 1], 0,
    p('M-2 128V26L46 34V128Z', col, 2.2) + p('M46 34L56 44V122L46 128Z', dark(col, 0.45), 1.8) + p('M2 32L42 38V78H2Z', windows, 1.2) + p('M-2 26L46 34L56 44L54 38L46 28L-2 20Z', '#ffd84a', 1.6) + ln('M0 23L46 31L54 41', 1.4, '#fff', { 'stroke-dasharray': '.1 4' }) + ln('M2 51.4H42M2 64.4H42', 1.6, '#2b1450') + p('M14 52h9v6h-9ZM31 65h9v6h-9Z', '#dfe6f2', 1) + ln('M16 54h5M16 56h5M33 67h5M33 69h5', 0.8, '#7f8bb0') + p('M-2 78H46V90H-2Z', '#2b1450', 1.6) + p('M0 94H44V128H0Z', '#ffd98a', 1.6) + p('M0 94H44V99L0 97Z', '#c96a4a') + signs + p('M46 80L56 84V94L46 92Z', '#2b1450', 1.2) + p('M48 96L54 98V120L48 124Z', '#ffc04a', 1));
  const mann = (x, col) => p(`M${x - 4} 126L${x - 5} 108Q${x - 5} 103 ${x} 103Q${x + 5} 103 ${x + 5} 108L${x + 4} 126Z`, col, 1.2) + ln(`M${x - 3} 108q3 3 6 0M${x} 111v12`, 0.8, '#fff3da') + p(`M${x - 1.4} 103v-3h2.8v3Z`, '#f3d7b0', 0.8) + c(x, 98, 3, '#f3d7b0', 1);
  back += plaza(0, '#b03a9a', glass('#ffd06a'), neon('M6 87L10 82H18L22 87M14 82V80M28 81h10v6h-10ZM38 82q4 2 0 4', '#7ff0ff') + mann(12, '#2a9ad8') + mann(25, '#e5408b') + mann(37, '#2fae5a')) + plaza(1, '#3a56c8', glass('#8fe6f0'), neon('M10 88L14 82H18L22 88ZM12 81a4 4 0 0 1 8 0M29 86q6 -8 12 0q-6 5 -12 0M41 86l3 -3v6Z', '#ff8ad0') + times(3, (i) => p(`M4 ${103 + i * 9}H40`, null, 1.4)) + dots([[9, 100], [17, 100], [25, 100], [33, 100], [10, 109], [19, 109], [28, 109], [36, 109], [8, 118], [18, 118], [27, 118], [35, 118]], 5.4, INK) + dots([[9, 100], [25, 100], [10, 109], [28, 109], [8, 118], [27, 118]], 3.8, C.red) + dots([[17, 100], [33, 100], [19, 109], [36, 109], [18, 118], [35, 118]], 3.8, C.gold));
  // wet paving that holds the lights
  const floor = r(-2, 122, 244, 60, a.fade([[0, '#6a3aa8'], [1, '#2a1a6a']]), 1.6) + mass(ln(list(9, (i) => `M${-60 + i * 45} 182L${60 + i * 15} 122`).join('') + 'M-2 132H242M-2 146H242M-2 164H242', 1, '#8f5ad0')) + mass(ln('M10 138h18M20 152h26M6 170h20M214 140h18M196 156h24M212 172h22M60 174h16M170 176h18', 2.4, '#ffb84a') + ln('M14 144h12M30 160h14M206 148h14M222 164h12M90 178h22M136 172h12', 2, '#ff7ac0') + ln('M4 160h12M226 156h10M180 168h12M50 142h8', 2, '#6fe0f0'), 2);
  const swag = (x0, y0, x1, y1, sag, count) => list(count, (i) => { const t = (i + 0.5) / count; return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag + 3]; });
  const wires = [swag(-4, 0, 58, 40, -4, 6), swag(244, 0, 182, 40, -4, 6), swag(-4, 44, 56, 44, 11, 5), swag(244, 44, 184, 44, 11, 5)], bulbs = wires.flat();
  const halo = a.glow([[0, '#ffe9a0', 0.9], [0.4, '#ffc04a', 0.4], [1, '#ffc04a', 0]]);
  const lights = ln(wires.map((w) => curve(w.map(([x, y]) => [x, y - 3]))).join(''), 1) + bulbs.map(([x, y]) => c(x, y, 8, halo)).join('') + dots(bulbs, 5.2, INK) + ['#ffe27a', '#ff8ac0', '#8ff0d0', '#ffb04a'].map((col, k) => dots(bulbs.filter((_, i) => i % 4 === k), 3.8, col)).join('') + dots(bulbs.map(([x, y]) => [x - 0.7, y - 0.8]), 1.1, '#fff');

  // --- the man himself
  const bud = a.pattern(12, 12, p('M3 1.6l1.4 1.4l-1.4 1.4l-1.4 -1.4ZM9 7.6l1.4 1.4l-1.4 1.4l-1.4 -1.4Z', '#ffd84a') + dots([[9, 3], [3, 9]], 1.6, '#ff9a8a'));
  const SELLER = { x: 120, y: 152, s: 1.16 };
  const look = { hair: 'quiff', stache: 'handlebar', skin: C.skin[1], line: 2.8 };
  const seller = dress(figure(a, { ...SELLER, ...look, feet: null, cloth: '#c2264a', print: bud, apron: '#fff3da', belly: 0.7, turn: 0.25, look: [0.6, -1.2], eyes: 'open', mouth: 'grin', cls: egg ? 'dgs' : undefined, arms: { l: [-34, -72, 'open', { turnHand: -30 }], r: [34, -72, 'open', { turnHand: 30, flipHand: 1 }] } }),
    p('M-14 -66Q0 -56 14 -66L15 -60Q0 -50 -15 -60Z', '#28a765', 1.8) + ln('M-11 -62.6l2 4.6M-5 -60l1 5M2 -59.6l0 5M8 -61l-1 5', 1.2, '#fff'));

  // --- the cart: painted panel, wheels and everything a plate needs
  const flower = a.stamp(times(8, (i) => `<g transform="rotate(${i * 45})">${p('M0 -2C-4 -5 -3 -10 0 -10.6C3 -10 4 -5 0 -2Z', '#ff5a96', 0.9)}</g>`) + times(8, (i) => `<g transform="rotate(${i * 45 + 22.5})">${p('M0 -1C-2.2 -3 -1.8 -5.6 0 -6C1.8 -5.6 2.2 -3 0 -1Z', '#fff3da')}</g>`) + c(0, 0, 2.6, C.gold, 0.9));
  const leaf = a.stamp(p('M0 0C4 -7 12 -8 18 -4C13 2 6 4 0 0Z', '#2fbf6a', 1) + ln('M2 -.6Q9 -4 15 -3.6', 0.8, '#c8ffb0'));
  const wheel = a.stamp(c(0, 0, 14, '#2a1a30', 2) + c(0, 0, 10.6, '#ffd84a', 1.2) + c(0, 0, 8.6, '#b5304a') + ln(times(6, (i) => { const t = (i * Math.PI) / 6; return `M${n(Math.cos(t) * 9)} ${n(Math.sin(t) * 9)}L${n(-Math.cos(t) * 9)} ${n(-Math.sin(t) * 9)}`; }), 1.8, '#ffd84a') + c(0, 0, 3.4, '#28a765', 1.2));
  let cart = e(120, 173, 72, 5, '#150a3a', 0, INK, { opacity: 0.5 }) + wheel(82, 162) + wheel(158, 162);
  cart += a.solid('M52 112H188L182 154H58Z', '#2456c8', { w: 3, hi: '#6fa0ff', inside: p('M60 119H180L175.6 148H64.4Z', '#ffb52e', 1.4) + p('M63.6 122H176.4L173 145H67Z', '#18a08f', 1.2) + ln('M57 115.6H184M60.6 151H179', 2.4, '#fff', { 'stroke-dasharray': '.1 4.6' }) }) +
    [[120, 133.6, 1.05], [88, 133.6, 0.86], [152, 133.6, 0.86]].map(([x, y, z]) => leaf(x + 6 * z, y - 3, z * 0.8, 20) + leaf(x - 6 * z, y - 3, [-z * 0.8, z * 0.8], 20) + flower(x, y, z)).join('') + dots([[104, 126], [136, 126], [104, 141], [136, 141], [71, 128], [169, 128]], 4.4, INK) + dots([[104, 126], [136, 126], [104, 141], [136, 141], [71, 128], [169, 128]], 3, '#ffe27a');
  cart += p('M44 104H196L190 113H50Z', '#e4382b', 2.8) + p('M44 104H196L195 106H45Z', '#ff8a6a') + ln('M52 109.6H190', 1.8, C.gold, { 'stroke-dasharray': '.1 5' });
  // clay pot of yoghurt, hills of bhallay, bowls of everything else
  const bhalla = a.stamp(p('M-5.6 1C-6.4 -3 -3 -5 0 -5C3.4 -5 6.4 -3 5.6 1C4 3.6 -4 3.6 -5.6 1Z', '#d9853a', 1.2) + p('M-3.6 -2.6Q-1 -4.4 2 -3.6', null, 1.4, '#ffd08a') + dots([[1, 0], [-2, 0.6], [3.4, -0.8]], 0.9, '#8a4218'));
  const hill = (x, y) => [[-12, 0], [-4, 0.6], [4, 0.6], [12, 0], [-8, -5.4], [0, -5], [8, -5.4], [-4, -10.6], [4, -10.6], [0, -15.6]].map(([u, v]) => bhalla(x + u, y + v)).join('');
  const bowl = (x, y, col, food, top) => p(`M${x - 8} ${y - 6}Q${x - 7} ${y + 1} ${x} ${y + 1}Q${x + 7} ${y + 1} ${x + 8} ${y - 6}Z`, col, 1.6) + e(x, y - 6, 8, 2.4, food, 1.4) + top;
  const pot = a.solid('M58 82C48 88 48 100 58 105H82C92 100 92 88 82 82Z', '#d2693a', { w: 2.4, hi: '#ffb07a', inside: ln('M50 92Q70 99 90 92', 2.4, '#fff3da', { 'stroke-dasharray': '3 2.4' }) + ln('M52 97Q70 104 88 97', 1, '#7a2f1a') }) + e(70, 81.6, 14, 4.4, '#e88a55', 2) + e(70, 81, 11, 3, '#fffaf0', 1) + p('M62 80Q66 74 71 77Q76 73 79 80Q70 84 62 80Z', '#fffaf0', 1.1) + ln('M75 79L86 66', 3.6) + ln('M75 79L86 66', 1.8, '#d5dde3');
  const wares = pot + hill(101, 101) + bowl(124, 104, '#fff3da', '#d8263a', dots([[121, 97.6], [126, 98.4]], 1.4, '#ff8a7a')) + bowl(141, 104, '#8fe0d0', '#4fae3a', ln('M136 97.6l3 .6M143 97l3 1', 1, '#b8f08a')) + bowl(158, 104, '#ffd84a', '#f0c060', dots([[153, 97], [157, 95.6], [161, 96.6], [156, 98.4], [160, 98.8], [163.4, 98]], 2.8, '#c98a3a') + dots([[153, 97], [157, 95.6], [161, 96.6], [156, 98.4], [160, 98.8]], 1.4, '#ffe0a0')) +
    p('M172 104V86H187V104Z', '#d8f4f8', 1.8) + p('M173.4 103V92L176 90L179 93L182 89L185.6 92V103Z', '#f0a848', 0.8) + ln('M175 101l3 -5M180 102l2 -6M184 100l-2 -4M176 95l4 1', 1, '#9a5a1a') + p('M171 86V82H188V86Z', '#e5408b', 1.5) + ln('M174.6 90V101', 1.4, '#fff');
  cart += at(187, 113, 1, 0, ln('M0 0V12', 1) + p('M-4 13Q-5 9 0 8.6Q5 9 4.4 13Q3 17.6 0 18Q-3 17.6 -4 13Z', '#ffe23f', 1.2) + times(4, (i) => p(`M${-5 + i * 3.4} ${19 + (i % 2)}q3 0 2.6 3q-.6 5 -3 6.6q-.6 -4.6 .4 -9.6Z`, i % 2 ? '#e4283f' : '#3fae4a', 0.9)));
  const plate = foodPlate(a);

  // --- hungry people
  const chunri = a.pattern(8, 8, dots([[2, 2], [6, 6]], 1.8, '#fff') + dots([[6, 2], [2, 6]], 1, '#ffd84a'));
  // the little one has the red chilli tin, and an idea
  const tin = p('M-5 6V-7H5V6Q0 8 -5 6Z', '#e4283f', 1.7) + p('M-5 -7Q-4 -13 0 -13Q4 -13 5 -7Q0 -5 -5 -7Z', '#dfe6f2', 1.6) + dots([[-2, -9.6], [0, -10.6], [2, -9.6]], 1.3, INK) + p('M-2 3C-4 -1 0 -4 3 -3C2 0 1 2 -2 3Z', '#ffd84a', 0.8) + ln('M3 -3l1.4 -1.4', 1.2, '#2fae5a');
  const crowd = {
    lady: { x: 44, y: 158, s: 0.9, line: 2.4, lady: 1, dupatta: '#ffcf3f', cloth: '#1f9ec8', print: chunri, legs: '#fff3da', turn: 0.6, look: [0.9, -1.2], eyes: 'wide', mouth: 'ooh', skin: C.skin[4], arms: { l: [-14, -34], r: [24, -62, 'open', { bangles: [C.red, C.gold, C.red] }] } },
    man: { x: 200, y: 158, s: 0.9, line: 2.4, hat: 'cap', hatColor: '#28a765', cloth: '#ff8a3c', legs: '#5a4ab0', stache: 'thick', belly: 0.5, turn: -0.6, look: [-0.9, -1.2], eyes: 'wide', mouth: 'tongue', skin: C.skin[0], arms: { l: [-25, -60, 'open'], r: [14, -36] } },
    kid: { x: 76, y: 172, s: 0.62, line: 2.1, kid: 1, hair: 'bunches', lady: 1, ribbon: C.red, cloth: '#8fdc4a', legs: '#e5408b', hem: -24, turn: 0.4, look: [0.6, -1.4], eyes: 'wide', mouth: 'grin', skin: C.skin[2], arms: { l: [-28, -72, 'fist', { held: at(-30, -82, 1.5, -14, tin) }], r: [22, -56, 'open'] } },
  };
  const people = Object.fromEntries(Object.entries(crowd).map(([k, o]) => [k, figure(a, { ...o, cls: egg ? `dg${k[0]}` : undefined })]));
  const cat = at(167, 172, 0.95, 0, ln('M9 -2Q18 0 17 -8', 5) + ln('M9 -2Q18 0 17 -8', 3, '#e9e4f4') + a.solid('M-8 0C-11 -10 -6 -17 0 -18C6 -17 11 -10 8 0Q0 3 -8 0Z', '#e9e4f4', { w: 1.8, inside: p('M2 -18C8 -14 10 -6 8 0H3Q6 -9 2 -18Z', '#4a3a5a') }) + p('M-9 -31L-8 -20Q0 -14 8 -20L9 -31L4.4 -27Q0 -28 -4.4 -27Z', '#e9e4f4', 1.8) + p('M9 -31L4.4 -27L3 -27Q4 -20 7 -19L8 -20Z', '#4a3a5a') + c(-3.4, -22.6, 2.2, '#c8f06a', 0.9) + c(3.4, -22.6, 2.2, '#c8f06a', 0.9) + dots([[-3, -23.4], [3.8, -23.4]], 1.8, INK) + p('M-1.2 -19.6h2.4l-1.2 1.2Z', C.pink, 0.4) + p('M0 -18.4Q2.6 -17.6 2.4 -14.6Q.6 -14 0 -18.4Z', '#f0686a', 0.8) + ln('M-6 -19.6l-6 -1M-6 -18.4l-6 1M6 -19.6l6 -1M6 -18.4l6 1', 0.7));
  return { a, back, floor, lights, seller, SELLER, look, cart, wares, plate, crowd, people, cat, tin };
}
const AIR = [[72, 62, -26], [83, 31, -16], [116, 15, 4], [152, 28, 16], [167, 61, 26]];
if ('faisalabad-d-ground'.includes(wanted)) {
  const q = dGround(), { a } = q;
  const trail = ln('M75 52Q76 44 80 38M92 24Q99 18 105 16.6M128 15Q138 17 144 22M160 36Q164 44 166 52', 2, '#fff', { 'stroke-dasharray': '4 3' });
  a.save(q.back + q.lights + q.floor + q.seller + trail + AIR.map(([x, y, rot]) => q.plate(x, y, 0.95, rot)).join('') + q.cart + q.wares + q.people.lady + q.people.man + q.people.kid + q.cat);
}
// The joke: chilli powder, one sneeze, and the plates come down again. "Topi pehnana" means to put a cap on somebody, and to trick them.
if ('faisalabad-d-ground-egg'.includes(wanted)) {
  const END = 2600, SNEEZE = 1080;
  const q = dGround(true), { a } = q, hat = plateHat(a);
  const css = {};
  // juggling, then straight up and gone
  const plates = AIR.map(([x, y], i) => {
    const stops = [[0, tf(x, y, AIR[i][2])]];
    for (let k = 1; k <= 4; k++) {
      const [u, v, rot] = AIR[(i + k) % 5];
      if ((i + k) % 5 === 0) stops.push([k * 245 - 122, tf(120, 80, 0)]);
      stops.push([k * 245, tf(u, v, rot)]);
    }
    const last = AIR[(i + 4) % 5];
    stops.push([SNEEZE, tf(last[0], last[1] + 3, last[2])], [SNEEZE + 190, tf(last[0], -40, last[2] * 6)], [END, tf(last[0], -40, last[2] * 6)]);
    css[`dgp${i}`] = { ease: 'ease-in-out', stops };
    return cls(`dgp${i}`, q.plate(0, 0, 0.95));
  }).join('');
  const face = (name, o, show) => { css[name] = { ease: 'step-end', stops: [[0, 'opacity:0'], ...show, [END, show.at(-1)[1]]] }; return cls(name, at(0, -80, 1, o.tilt ?? 0, head(a, { ...q.look, lw: q.look.line / q.SELLER.s / 1.6, ...o }))); };
  const ON1 = 'opacity:1', OFF1 = 'opacity:0';
  const seller = swapHead(q.seller, 'dgs',
    face('dgh1', { turn: 0, eyes: 'shut', brow: 3, mouth: 'ooh', tilt: -9 }, [[760, ON1], [SNEEZE, OFF1]]) +
    face('dgh2', { turn: -0.2, eyes: 'shut', brow: -2, mouth: 'shout', tilt: 7 }, [[SNEEZE, ON1], [1330, OFF1]]) +
    face('dgh3', { turn: 0, look: [0, -1.4], eyes: 'wide', mouth: 'flat' }, [[1330, ON1], [2290, OFF1]]) +
    face('dgh4', { turn: 0.2, eyes: 'happy', mouth: 'grin', tilt: 4 }, [[2290, ON1]]));
  css.dgsh = until(760, END);
  css.dgbody = { origin: [120, 110], stops: [[0, tf()], [760, tf()], [900, tf(0, -3, -2)], [1040, tf(0, -5, -4)], [SNEEZE + 40, tf(0, 7, 5)], [1240, tf(0, 1, 1)], [1330, tf()], [2230, tf()], [2280, tf(0, 2)], [2380, tf(0, -1)], [END, tf()]] };
  css.dgsl = { origin: [-12.5, -57], stops: [[0, tf()], [250, tf(0, 0, 8)], [500, tf(0, 0, -4)], [750, tf(0, 0, 8)], [SNEEZE - 40, tf(0, 0, 4)], [SNEEZE + 70, tf(0, 0, -52)], [1400, tf(0, 0, -20)], [2240, tf(0, 0, -10)], [2380, tf(0, 0, -46)], [END, tf(0, 0, -40)]] };
  css.dgsr = { origin: [12.5, -57], stops: [[0, tf()], [250, tf(0, 0, -8)], [500, tf(0, 0, 4)], [750, tf(0, 0, -8)], [SNEEZE - 40, tf(0, 0, -4)], [SNEEZE + 70, tf(0, 0, 52)], [1400, tf(0, 0, 10)], [2200, tf(0, 0, -4)], [2260, tf(0, 0, 6)], [2360, tf()], [END, tf()]] };
  // the tin and its red cloud
  css.dgkl = { origin: [-12.5, -57], stops: [[0, tf()], [200, tf()], [290, tf(0, 0, 26)], [370, tf(0, 0, 8)], [450, tf(0, 0, 28)], [530, tf(0, 0, 8)], [620, tf(0, 0, 26)], [760, tf()], [END, tf()]] };
  css.dgred = { origin: [0, 0], stops: [[0, OFF + tf(64, 104, 0, 0.3)], [280, OFF + tf(64, 104, 0, 0.3)], [360, ON + tf(70, 92, 20, 0.7)], [720, ON + tf(110, 68, 90, 1)], [900, ON + tf(120, 68, 140, 0.7)], [1020, OFF + tf(121, 67, 160, 0.2)], [END, OFF + tf(121, 67, 160, 0.2)]] };
  const red = cls('dgred', p(tufts([[-12, 0], [-7, -8], [2, -9], [11, -5], [12, 4], [4, 9], [-7, 8]], 5, 2), '#e4283f', 0, INK, { opacity: 0.6 }) + dots([[-8, -3], [-3, 4], [2, -5], [7, 2], [-1, -1], [9, -7], [-12, 6], [4, 8]], 2, '#ff9a5a'));
  css.dgboom = { origin: [122, 76], stops: [[0, OFF + 'transform:scale(.1)'], [SNEEZE, OFF + 'transform:scale(.1)'], [SNEEZE + 10, ON + 'transform:scale(.2)'], [SNEEZE + 130, ON + 'transform:scale(1.15)'], [SNEEZE + 240, ON + 'transform:scale(1.25)'], [SNEEZE + 330, OFF + 'transform:scale(1.4)'], [END, OFF + 'transform:scale(1.4)']] };
  const boom = cls('dgboom', p(poly(list(22, (i) => { const t = (i * Math.PI) / 11, l = i % 2 ? 22 : 42; return [122 + Math.cos(t) * l * 1.3, 80 + Math.sin(t) * l * 0.8]; })), '#fff3da', 2.4) + p(poly(list(22, (i) => { const t = (i * Math.PI) / 11, l = i % 2 ? 13 : 27; return [122 + Math.cos(t) * l * 1.3, 80 + Math.sin(t) * l * 0.8]; })), '#ff8a5a', 1.4) + ln('M106 76q4 -5 8 0t8 0t8 0t8 0M108 86q4 -5 8 0t8 0t8 0', 2, '#fff'));
  // plates come home, one head at a time
  const land = (name, ms, x, y, s, feet, rot) => {
    css[`${name}h`] = { ease: 'ease-in', stops: [[0, tf(x, -40, rot * 4, s)], [ms - 190, tf(x, -40, rot * 4, s)], [ms, tf(x, y + 2, rot, s)], [ms + 90, tf(x, y - 3, rot * 0.4, s)], [ms + 170, tf(x, y, rot, s)], [END, tf(x, y, rot, s)]] };
    css[`${name}b`] = { origin: feet, stops: [[0, tf()], [ms - 10, tf()], [ms + 50, tf(0, 0, 0, [1.08, 0.88])], [ms + 140, tf(0, 0, 0, [0.97, 1.04])], [ms + 230, tf()], [END, tf()]] };
    return cls(`${name}h`, hat(0, 0));
  };
  const lady = cls('dgA' + 'b', q.people.lady + land('dgA', 1640, 45, 75, 1.02, [44, 158], -6));
  const man = cls('dgBb', q.people.man + land('dgB', 1800, 199, 75, 1.02, [200, 158], 5));
  const kid = cls('dgCb', q.people.kid + land('dgC', 1950, 76.5, 113, 0.92, [76, 172], -5));
  const cat = cls('dgDb', q.cat + land('dgD', 2090, 167.4, 150, 0.66, [167, 172], 6));
  css.dgfive = { ease: 'ease-in', stops: [[0, tf(168, -40, 40)], [2060, tf(168, -40, 40)], [2240, tf(168, 62, 6)], [2300, tf(168, 58, -4)], [2380, tf(168, 61, 2)], [END, tf(168, 61, 2)]] };
  css.dgshine = { origin: [168, 52], stops: [[0, OFF + 'transform:scale(.2)'], [2290, OFF + 'transform:scale(.2)'], [2420, ON + 'transform:scale(1.15)'], [END, ON + 'transform:scale(1)']] };
  const shine = cls('dgshine', ln('M146 48l-7 -4M150 38l-5 -6M160 32l-2 -7M174 31l2 -7M185 37l5 -6', 5) + ln('M146 48l-7 -4M150 38l-5 -6M160 32l-2 -7M174 31l2 -7M185 37l5 -6', 2.6, '#ffe27a'));
  a.save(q.back + q.lights + q.floor + cls('dgbody', seller) + plates + red + boom + cls('dgfive', q.plate(0, 0, 0.95)) + shine + q.cart + q.wares + lady + man + kid + cat, motion(END, css));
}

// ===== Kohinoor City: Dadi meets her first escalator, and it looks far too clean for shoes =====
const STEP = { x: 97, y: 143, dx: 11.6, dy: 9.6, many: 8 };
const onStep = (k) => [STEP.x + (k + 0.5) * STEP.dx, STEP.y - k * STEP.dy];
function kohinoor(egg = false) {
  const a = new Picture('faisalabad-kohinoor-city', 52);
  // --- a glass roof full of noon
  let back = r(0, 0, 240, 150, '#d3f3f0') + p('M0 0H240V34Q120 8 0 34Z', a.fade([[0, '#35b4e8'], [1, '#c8f2ff']])) + p('M96 -6L60 26L84 21L108 -6ZM150 -6L166 21L190 26L172 -6Z', '#ffffff', 0, INK, { opacity: 0.45 }) + cloud(a, 60, 9, 0.34, '#ffffff', '#5ab4d8') + cloud(a, 204, 12, 0.36, '#ffffff', '#5ab4d8');
  back += ln('M0 34Q120 8 240 34', 3.4, '#f0a83a') + ln('M0 34Q120 8 240 34', 1, '#fff0b8') + ln('M20 -4L14 31M60 -4L52 25M100 -4L96 21M140 -4L144 21M180 -4L188 25M220 -4L226 31M0 14Q120 -10 240 14', 1.5, '#f0a83a');
  // --- upper floor shops behind a glass railing
  const shopUp = (x, w, col, inside) => p(`M${x} 66V38H${x + w}V66Z`, col, 1.3) + p(`M${x + 2} 66V46H${x + w - 2}V66Z`, '#fff3c8', 1) + inside + p(times(Math.round(w / 6), (i) => `M${n(x + i * 6)} 38h3v5q-1.5 2 -3 0Z`), '#fff');
  const doll = (x, y, s, col, more = '') => at(x, y, s, 0, p('M-5 0L-4 -11Q-6 -15 -4 -19Q0 -21 4 -19Q6 -15 4 -11L5 0Z', col, 1.6) + ln('M-3 -17q3 3 6 0M0 -14v11', 1, '#fff3da') + p('M-1.6 -20v-3h3.2v3Z', '#f0d2a8', 1) + e(0, -26, 3.6, 4.4, '#f0d2a8', 1.5) + more);
  back += p('M0 66V36Q120 12 240 36V66Z', '#ffe6c4', 1.2) + shopUp(4, 38, '#e5408b', doll(13, 65, 0.7, '#2a9ad8') + doll(23, 65, 0.7, '#ffb52e', p('M0 -24Q3 -26 6 -23Q3 -23 0 -23Q-3 -23 -6 -23Q-3 -26 0 -24Z', INK, 0.8)) + doll(33, 65, 0.7, '#8a4bd0')) + shopUp(47, 36, '#17a3b8', p('M51 62H79V66H51Z', '#b87545', 0.8) + dots([[54, 60], [60, 60], [66, 60], [72, 60], [77, 60]], 4, '#e4382b') + dots([[57, 55], [63, 55], [69, 55], [75, 55]], 4, C.gold)) + shopUp(128, 40, '#1fa35a', p(times(6, (i) => `M${131 + i * 6} 65V${54 - (i % 3) * 2}h4V65Z`), '#ff7a5a', 0.7) + ln('M130 50h36', 1)) + shopUp(176, 62, '#7a4ad0', doll(186, 65, 0.7, '#e4382b') + doll(236, 65, 0.7, '#1fa35a'));
  back += p('M0 66H240V74H0Z', '#fff8ea', 1.6) + p('M0 71H240V74H0Z', '#e0b48a') + p('M0 50H128V66H0Z', '#aeeaf2', 0, INK, { opacity: 0.5 }) + ln('M0 50H128', 2.6) + ln('M0 50H128', 1.2, C.gold) + ln('M20 50V66M44 50V66M68 50V66M92 50V66', 1.2, '#7fc4d0') + ln('M6 64l8 -11M26 64l8 -11M50 64l8 -11M74 64l8 -11', 1.3, '#fff');
  // --- ground floor: a jeweller on the left, a cloth shop under the stairs
  back += p('M0 74H240V146H0Z', '#f7dcc0') + p('M2 144V84H46V144Z', '#c23a6a', 1.6) + p('M6 144V94H42V144Z', '#5a1f5a', 1.2) + a.solid('M-2 78H50L54 90Q50 95 45 90Q40 95 35 90Q30 95 25 90Q20 95 15 90Q10 95 5 90Q0 95 -4 90Z', '#ffcf4a', { w: 1.6, inside: p('M5 78h10l0 18h-10ZM25 78h10l0 18h-10ZM45 78h10v18h-10Z', '#e5408b') });
  back += p('M54 146V74H62V146Z', '#fffaf0', 1.6) + p('M59 146V74H62V146Z', '#dcc6b4') + p('M52 80V74H64V80ZM52 146V140H64V146Z', C.gold, 1.2);
  const BOLTS = ['#e4382b', '#ff8a2e', '#ffd23f', '#2fae5a', '#17a3b8', '#2a5bd7', '#8a4bd0', '#e5408b'];
  back += p('M122 146V80H240V146Z', '#8a4a2e', 1.8) + p('M126 146V84H240V146Z', '#5a2a3a');
  back += times(4, (row) => times(12, (i) => { const x = 127 + i * 9.6, y = 86 + row * 15, col = BOLTS[(i * 3 + row * 5) % 8]; return x + 0.77 * y < 212 ? '' : p(`M${n(x)} ${y}h8.4v12h-8.4Z`, col, 0.8) + p(`M${n(x + 5.8)} ${y}h2.6v12h-2.6Z`, dark(col, 0.3)) + ln(`M${n(x + 1.6)} ${y + 2}v8`, 1.1, light(col, 0.55)) + dots([[x + 4, y + 3.4], [x + 4, y + 8]], 1.3, '#fff'); }) + p(`M124 ${98 + row * 15}H240v3H124Z`, '#c98a4a', 0.8));
  // a glass lift, and the calmest customer in the city inside it
  const shaft = p('M84 146V20H116V146Z', '#bff0f6', 1.6) + p('M88 146V20H92V146ZM108 146V20H112V146Z', '#e8fcff') + ln('M100 20V146', 1.4, '#6fb0c0') + ln('M84 74H116', 2.4);
  const goat = at(0, 0, 0.92, 0, ln('M-6 -7V0M-2 -6V0M5 -6V0M9 -7V0', 3.6) + ln('M-6 -7V-.6M-2 -6V-.6M5 -6V-.6M9 -7V-.6', 1.7, '#fff6e4') + a.solid('M-9 -9C-10 -16 -5 -18 1 -17C6 -18 12 -16 11 -9C9 -5 -7 -5 -9 -9Z', '#fff6e4', { w: 1.6, inside: p('M2 -18Q10 -14 6 -5L12 -5V-18Z', '#b5703c') }) + p('M-8 -15L-12 -26Q-15 -27 -16 -23L-17 -18Q-15 -15 -12 -16L-8 -9Z', '#fff6e4', 1.5) + p('M-11 -25q3 -5 0 -8q-4 3 -3 8ZM-8 -24l5 -1l-3 4Z', '#8a5a3a', 1) + c(-13.4, -22, 1, INK) + ln('M-15.6 -17q-1 3 .4 5M-16.4 -18.8q1.6 .6 2.6 -.4', 1) + p('M-15 -28Q-10 -33 -5 -27L-7 -25Q-11 -28 -14 -26Z', C.red, 1));
  const cabin = p('M85 0V-38H115V0Z', '#ffffff', 1.8, INK, { 'fill-opacity': 0.65 }) + at(101, -2, 1, 0, goat) + p('M84 -38V-42H116V-38ZM84 0V4H116V0Z', C.gold, 1.5) + ln('M89 -8l12 -20M94 -6l7 -12', 1.6, '#fff', { opacity: 0.8 });

  // --- shining marble floor
  const floor = p('M-2 142H242V182H-2Z', '#fff4e2', 1.8) + mass(p(times(5, (row) => times(18, (i) => { const rows = [142, 146.4, 152, 159.4, 169, 182], [y0, y1] = [rows[row], rows[row + 1]], f = (u, y) => 120 + (u - 9) * (17 + (y - 142) * 0.62); return (i + row) % 2 ? `M${n(f(i, y0))} ${y0}L${n(f(i + 1, y0))} ${y0}L${n(f(i + 1, y1))} ${y1}L${n(f(i, y1))} ${y1}Z` : ''; })), '#ff9f8a'), 2) + p('M46 152Q66 146 88 152L84 178Q66 182 50 178Z', '#fff', 0, INK, { opacity: 0.45 }) + ln('M14 158h12M8 172h16M118 158h22M150 172h28M196 156h20M208 174h14M100 176h14', 1.8, '#fff');

  // --- the escalator
  const { x: X, y: Y, dx, dy, many } = STEP;
  const line = (k, up) => `${n(X + k * dx)} ${n(Y - k * dy - up)}`;
  const TOPX = X + many * dx, TOPY = Y - many * dy;
  const glassD = `M${X - 14} ${Y}V${Y - 20}Q${X - 14} ${Y - 28} ${X - 4} ${Y - 28}Q${X + 2} ${Y - 29} ${X + 8} ${Y - 34}L${TOPX - 6} ${TOPY - 23}Q${TOPX + 4} ${TOPY - 29} ${TOPX + 14} ${TOPY - 29}H${TOPX + 22}Q${TOPX + 30} ${TOPY - 28} ${TOPX + 30} ${TOPY - 20}V${TOPY}L${TOPX} ${TOPY + 4}L${X} ${Y + 4}Z`;
  const farSide = p(glassD, '#9fe4ee', 0, INK, { opacity: 0.6 }) + ln(times(4, (i) => `M${line(i * 2 + 1, 2)}l9 -20M${line(i * 2 + 1.5, 2)}l6 -13`), 1.6, '#fff') + ln(glassD, 5.6) + ln(glassD, 3, '#e4382b') + ln(glassD, 1, '#ffb0a0', { 'stroke-dasharray': '9 6' });
  const stepAt = (k) => p(`M${line(k, 0)}h${dx}v${n(dy + 6)}h${-dx}Z`, '#b9c9d8', 1.5) + p(`M${line(k, 0)}h${dx}v2.6h${-dx}Z`, '#eef5fb') + ln(`M${n(X + k * dx + 2.6)} ${n(Y - k * dy + 4.4)}v6M${n(X + k * dx + 5.8)} ${n(Y - k * dy + 4.4)}v6M${n(X + k * dx + 9)} ${n(Y - k * dy + 4.4)}v6`, 1, '#7488a0') + ln(`M${line(k, 0)}h${dx}`, 1.8, C.gold);
  const stepsOf = (from0, to0) => list(to0 - from0, (i) => stepAt(from0 + i)).join('');
  const shaftOf = (inner) => a.clip(`M${X - 0.6} 20H${TOPX}V${Y + 8}H${X - 0.6}Z`, inner);
  const band = `M${X - 20} ${Y}L${X + dx} ${Y + 1.6}L${TOPX + 6} ${TOPY + 5}H242V${TOPY + 19}H${TOPX + 13}L${X + 30} ${Y + 12}H${X - 20}Z`;
  const tile = a.stamp(p('M0 -4.4L4.4 0L0 4.4L-4.4 0Z', C.gold, 0.9) + c(0, 0, 1.6, '#e4382b', 0.6));
  const side = a.solid(band, '#2456c8', { w: 2.8, hi: '#7fa8ff', inside: ln(`M${line(1.9, -5)}L${line(9, -5)}H242M${line(3.2, -21)}L${line(9.8, -20.4)}H242`, 1.3, '#fff', { 'stroke-dasharray': '.1 3.4' }) }) + times(9, (i) => tile(X + 24.4 + i * 9.7, Y + 2.4 - i * 8.03, 0.9)) + times(4, (i) => tile(TOPX + 21 + i * 11, TOPY + 12, 0.9)) + dots([[X - 14, Y + 6], [X - 4, Y + 6], [X + 6, Y + 6.4]], 4, INK) + dots([[X - 14, Y + 6], [X - 4, Y + 6], [X + 6, Y + 6.4]], 2.8, C.gold);
  const plates = p(`M${X - 20} ${Y - 1}H${X + 1}V${Y + 3.4}H${X - 20}Z`, '#dfe8f0', 1.6) + ln(`M${X - 17} ${Y + 1.2}h15`, 1.1, '#8598ae', { 'stroke-dasharray': '1.4 1.4' });
  const landing = p(`M${TOPX - 1} ${TOPY - 1}H242V${TOPY + 5}H${TOPX - 1}Z`, '#fff8ea', 1.8) + ln(`M${TOPX + 2} ${TOPY + 1}h18`, 1.4, '#8598ae', { 'stroke-dasharray': '1.6 1.6' });

  // --- people
  const leafy = a.pattern(11, 11, p('M2 4Q4 0 6 4Q4 8 2 4ZM7.6 9Q9 6 10.6 9Q9 12 7.6 9Z', '#17857a') + dots([[8.4, 3], [2.4, 9]], 2, '#e5408b') + dots([[8.4, 3], [2.4, 9]], 0.9, '#ffe27a'));
  const shoes = footwear(a);
  const DADI = { x: 66, y: 151, s: 1.06 };
  const dadiLook = { lady: 1, dupatta: '#fffaf2', cloth: '#74d8c6', print: leafy, legs: '#fff3da', hairColor: '#d9d4de', glasses: 'clear', skin: C.skin[2], line: 2.7, trim: '#e5408b' };
  const slip = at(33, -29, 1.3, 76, shoes.chappal(0, 0));
  const dadi = figure(a, { ...DADI, ...dadiLook, shoe: C.skin[2], turn: 0.6, look: [0.9, 1.1], eyes: 'wide', mouth: 'ooh', feet: [[-8, 0], [9, 0]], cls: egg ? 'kcd' : undefined, arms: { l: [-18, -36], r: [30, -47, 'fist', { bangles: [C.gold, C.green, C.gold], held: egg ? cls('kcslip', slip) : slip }] } }).replace(/fill-opacity="0.35"/g, 'fill-opacity="0.12"');
  const bag = (x, y, s, col) => at(x, y, s, 0, ln('M-4 -10q0 -6 4 -6q4 0 4 6', 1.6) + p('M-8 -10H8L10 10H-10Z', col, 1.9) + p('M4 -10H8L10 10H5Z', dark(col, 0.3)) + p('M-1 -5l1.8 3.4l3.6 .6l-2.6 2.6l.6 3.6l-3.4 -1.8l-3.4 1.8l.6 -3.6l-2.6 -2.6l3.6 -.6Z', '#fff', 0.7));
  const uncle = figure(a, { x: 24, y: 147, s: 0.9, line: 2.4, cloth: '#ffb23e', legs: '#4a5ab8', vest: '#2f4fa8', stache: 'thick', hair: 'short', turn: 0.6, look: [0.9, 0.4], eyes: 'narrow', brow: 2, mouth: 'flat', skin: C.skin[0], shoe: egg ? C.skin[0] : '#7a3b1c', cls: egg ? 'kcu' : undefined, arms: { l: [-16, -36], r: [17, -33, 'fist', { held: bag(18, -20, 0.95, '#e4382b') }] } });
  const [bx, by] = onStep(4);
  const boy = figure(a, { x: bx, y: by, s: 0.62, line: 2.1, kid: 1, hair: 'curly', cloth: '#ff5a5a', legs: '#2a5bd7', shoe: '#fff', hem: -25, turn: -0.5, look: [-1, 0.5], eyes: 'happy', mouth: 'grin', skin: C.skin[2], cls: egg ? 'kcb' : undefined, arms: { l: [-27, -56, 'open'], r: [20, -40] } });
  const guard = figure(a, { x: 217, y: TOPY - 1, s: 0.56, line: 2, hat: 'cap', hatColor: '#23408f', cloth: '#5b86d8', legs: '#23408f', shoe: INK, stache: 'handlebar', sash: '#fff3da', pocket: 1, turn: -0.5, look: [-1, 0.6], eyes: 'open', mouth: 'flat', skin: C.skin[3], cls: egg ? 'kcg' : undefined, arms: { l: [-19, -34], r: [18, -34] } });
  // a cat that has understood handrails
  const cat = at(180, 45.4, 0.74, -39.6, a.solid('M-13 1C-14 -6 -8 -10 0 -10C8 -10 13 -6 13 1Z', '#f4a04a', { w: 1.7, inside: ln('M-3 -10q-2 4 0 8M3 -10q-2 4 0 8M8 -8q-2 3 0 7', 1.4, '#b8602a') }) + p('M-20 -4L-20 -12L-16 -9.4H-12L-8 -12L-8 -4Q-10 1 -14 1Q-19 1 -20 -4Z', '#f4a04a', 1.7) + ln('M-17.6 -4.6q1.4 1.4 2.8 0M-13 -4.6q1.4 1.4 2.8 0M12 0Q19 1 19 8', 1.1) + ln('M12 0Q19 1 19 8', 4) + ln('M12 0Q19 1 19 8', 2.2, '#f4a04a'));
  // cloth hung from the roof, as only a mill town would do it
  const cloth = (x, w, h, col, two) => p(`M${x} 6H${x + w}V${h}Q${x + w * 0.75} ${h + 4} ${x + w / 2} ${h}T${x} ${h}Z`, col, 1.6) + p(`M${x + w * 0.66} 6H${x + w}V${h}Q${x + w * 0.83} ${h + 3} ${x + w * 0.66} ${h + 1}Z`, dark(col, 0.28)) + dots(list(6, (i) => [x + w * (i % 2 ? 0.3 : 0.62), 11 + i * (h - 14) / 6]), 3, two) + ln(`M${x} ${h - 4}Q${x + w / 4} ${h - 7} ${x + w / 2} ${h - 4}T${x + w} ${h - 4}`, 1.2, two) + ln(`M${x - 1} 6h${w + 2}`, 2.2);
  const drapes = cloth(121, 13, 38, '#e5408b', '#ffe27a') + cloth(138, 12, 30, '#ffb52e', '#b5304a') + cloth(154, 13, 26, '#17a3b8', '#fff') + cloth(12, 11, 34, '#8a4bd0', '#ffe27a') + cloth(28, 12, 28, '#ff7a3a', '#fff');
  return { a, back, shaft, cabin, floor, farSide, stepsOf, shaftOf, side, plates, landing, dadi, dadiLook, DADI, uncle, boy, guard, cat, drapes, shoes, bag, TOPX, TOPY };
}
if ('faisalabad-kohinoor-city'.includes(wanted)) {
  const q = kohinoor(), { a } = q;
  a.save(q.back + q.shaft + at(0, 71, 1, 0, q.cabin) + q.drapes + q.floor + q.farSide + q.shaftOf(q.stepsOf(0, STEP.many)) + q.side + q.landing + q.plates + q.cat + q.boy + q.guard + q.uncle + q.dadi);
}
// The joke: she puts her chappals down first, out of respect. The stairs take them. Then everybody takes their shoes off.
if ('faisalabad-kohinoor-city-egg'.includes(wanted)) {
  const END = 2600, BEAT = 200, STOP = 2400, DOWN = 600;
  const q = kohinoor(true), { a, TOPX, TOPY } = q, { dx, dy, many } = STEP;
  const css = {};
  // the stairs run by one step again and again
  const run = [];
  for (let t = 0; t < STOP; t += BEAT) run.push([t, tf()], [t + BEAT - 3, tf(dx, -dy)]);
  css.kcrun = { ease: 'linear', stops: [...run, [STOP, tf()], [END, tf()]] };
  // a pair of shoes: flies in, lands on the lowest step, rides up
  const ride = (name, shoe, t0, [fx, fy], s = 0.86) => {
    const [x0, y0] = onStep(0), left = Math.min(many, (STOP - t0) / BEAT), y1 = y0 - left * dy;
    const top = left >= many ? [[t0 + many * BEAT, ON + tf(x0 + many * dx, y1 - 0.6)], [t0 + many * BEAT + 60, ON + tf(TOPX + 7, TOPY - 1.4)]] : [[STOP, ON + tf(x0 + left * dx, y1)]];
    const before = t0 === DOWN ? [[0, OFF + tf(x0, y0)], [t0 - 10, OFF + tf(x0, y0)]] : [[0, OFF + tf(fx, fy)], [t0 - 260, OFF + tf(fx, fy)], [t0 - 250, ON + tf(fx, fy)], [t0 - 130, ON + tf((fx + x0) / 2, Math.min(fy, y0) - 24, 200)], [t0 - 10, ON + tf(x0 - 2, y0, 360)]];
    css[name] = { ease: 'linear', stops: [...before, [t0, ON + tf(x0, y0, t0 === DOWN ? 0 : 360)], ...top.map(([ms, rule], i) => [ms, t0 === DOWN ? rule : ON + tf(x0 + left * dx, y1, 360)]), [END, t0 === DOWN ? top.at(-1)[1] : ON + tf(x0 + left * dx, y1, 360)]] };
    return cls(name, at(0, 0, s, 0, shoe(0, 0)));
  };
  const { chappal, peshawari, jogger, khussa, heel, boot, pump } = q.shoes;
  const row = [[peshawari, 1000, [30, 142]], [heel, 1200, [6, 120]], [jogger, 1400, [4, 130]], [khussa, 1600, [8, 110]], [boot, 1800, [2, 126]], [pump, 2000, [6, 118]], [jogger, 2200, [4, 130]], [khussa, 2400, [8, 112]]];
  const riders = row.map(([shoe, t0, start], i) => ride(`kcs${i}`, shoe, t0, start)).join('') + ride('kcs9', chappal, DOWN, [0, 0], 1.05);
  // Dadi: bends, puts them down, waits politely, understands
  const dh = (o) => at(0, -80, 1, o.tilt ?? 0, head(a, { ...q.dadiLook, lw: q.dadiLook.line / q.DADI.s / 1.6, ...o })).replace(/fill-opacity="0.35"/g, 'fill-opacity="0.12"');
  css.kcslip = until(DOWN - 10, END);
  css.kcdh = until(620, END);
  css.kcd1 = { ease: 'step-end', stops: [[0, 'opacity:0'], [620, 'opacity:1'], [1050, 'opacity:0'], [END, 'opacity:0']] };
  css.kcd2 = from(1050, END);
  const dadi = swapHead(q.dadi, 'kcd', cls('kcd1', dh({ turn: 0.4, eyes: 'happy', mouth: 'smile' })) + cls('kcd2', dh({ turn: 0.6, look: [0.9, -1], eyes: 'wide', mouth: 'shout', brow: 0, tilt: -5 })));
  css.kcbody = { origin: [66, 151], stops: [[0, tf()], [250, tf()], [540, tf(2, 1, 9)], [640, tf(2, 1, 8)], [820, tf()], [1050, tf()], [1130, tf(0, -8, -3)], [1250, tf()], [1700, tf()], [1800, tf(0, -5, -2)], [1900, tf()], [2200, tf()], [2290, tf(0, -5, -2)], [2390, tf()], [END, tf()]] };
  css.kcdr = { origin: [12.5, -57], stops: [[0, tf()], [250, tf()], [540, tf(0, 0, 30)], [640, tf(0, 0, 28)], [820, tf(0, 0, 40)], [1050, tf(0, 0, 40)], [1160, tf(0, 0, -62)], [1300, tf(0, 0, -50)], [1500, tf(0, 0, -62)], [1700, tf(0, 0, -50)], [1900, tf(0, 0, -62)], [2100, tf(0, 0, -50)], [END, tf(0, 0, -58)]] };
  css.kcdl = { origin: [-12.5, -57], stops: [[0, tf()], [1050, tf()], [1160, tf(0, 0, 12)], [1300, tf()], [1700, tf()], [1800, tf(0, 0, 12)], [1900, tf()], [END, tf()]] };
  // the uncle behind her sees a rule and follows it
  const foot = (k, col) => p(`M${k * 7 - k * 4} -5.5L${k * 7 + k * 3.4} -5Q${k * 7 + k * 9.6} -3 ${k * 7 + k * 10.4} -1.4Q${k * 7 + k * 9.6} .6 ${k * 7 + k * 6} .6H${k * 7 - k * 4.4}Z`, col, 1.5);
  css.kcshod = until(740, END);
  const uncle = dress(q.uncle, cls('kcshod', foot(-1, '#7a3b1c') + foot(1, '#7a3b1c')));
  css.kcu1 = { origin: [24, 147], stops: [[0, tf()], [640, tf()], [720, tf(0, -7, 4)], [820, tf()], [1300, tf()], [1400, tf(0, -4)], [1500, tf()], [END, tf()]] };
  // the boy rides on to the top and laughs until he bends
  const [bx, by] = onStep(4), up = [231 - bx, TOPY - 1 - by];
  css.kcboy = { origin: [bx, by], ease: 'linear', stops: [[0, tf()], [4 * BEAT, tf(4 * dx, -4 * dy, 0, 0.94)], [1000, tf(...up, 0, 0.88)], ...list(9, (i) => [1100 + i * 160, tf(up[0], up[1] + (i % 2 ? 0 : -2.4), 0, 0.88)]), [END, tf(...up, 0, 0.88)]] };
  css.kcbl = { origin: [-12.5, -57], stops: [[0, tf()], [200, tf(0, 0, 16)], [400, tf(0, 0, -12)], [600, tf(0, 0, 16)], [800, tf()], [1100, tf(0, 0, -20)], [1300, tf()], [1500, tf(0, 0, -20)], [1700, tf()], [END, tf(0, 0, -14)]] };
  // and the guard knows a V.I.P. when he sees one
  css.kcgr = until(2230, END); css.kcsal = from(2230, END);
  const salute = dress(q.guard, cls('kcsal', arm(a, [12.5, -57], [15.5, -90], { cloth: '#5b86d8', skin: C.skin[3], hand: 'open', lw: 2.2, turnHand: -60 })));
  css.kcg1 = { origin: [217, 66], stops: [[0, tf()], [2200, tf()], [2280, tf(0, -4)], [2370, tf()], [END, tf()]] };
  css.kclift = { stops: [[0, tf(0, 71)], [200, tf(0, 71)], [1500, tf(0, 98)], [1800, tf(0, 98)], [END, tf(0, 71)]] };
  a.save(q.back + q.shaft + cls('kclift', q.cabin) + q.drapes + q.floor + q.farSide + q.shaftOf(cls('kcrun', q.stepsOf(-1, many))) + q.side + q.landing + q.plates + q.cat + cls('kcboy', q.boy) + cls('kcg1', salute) + riders + cls('kcu1', uncle) + cls('kcbody', dadi), motion(END, css));
}

// ===== Iqbal Stadium: night match, the ball is in the air and Moti has seen it =====
const TEAM = { one: '#ffb01f', two: '#d8283f' }, OTHERS = { one: '#19b3a6', two: '#1c3f94' };
function stadium(egg = false) {
  const a = new Picture('faisalabad-iqbal-stadium', 77);
  const halo = a.glow([[0, '#ffffff', 0.95], [0.3, '#dff2ff', 0.5], [1, '#8fc8ff', 0]]);
  // --- night sky cut by light
  let back = r(0, 0, 240, 110, a.fade([[0, '#101a66'], [0.5, '#2c3cb8'], [0.85, '#7a5ae0']])) + mass(dots(list(24, () => [a.between(30, 214), a.between(2, 40)]), 0.9, '#fff'));
  back += p('M20 22L150 108H60ZM222 22L92 108H186Z', '#cfe6ff', 0, INK, { opacity: 0.2 }) + p('M20 22L96 108H20ZM222 22L150 108H222Z', '#fff6c8', 0, INK, { opacity: 0.18 });
  back += floodlight(a, 88, 58, 34, 0.55, 1, halo) + floodlight(a, 168, 58, 34, 0.55, -1, halo);
  // --- the bowl: two tiers full of people
  const COL = ['#ffb01f', '#e4283f', '#fff3da', '#19b3a6', '#e5408b', '#5a8cff', '#8fdc4a', '#ff7a2e'];
  const people = (seed) => {
    let bodies = {}, heads = '', arms = '';
    list(10, (i) => {
      const x = 3 + (i % 5) * 6.4 + (i > 4 ? 3.2 : 0), y = i > 4 ? 14.4 : 7, col = COL[(i * 3 + seed) % 8];
      bodies[col] = `${bodies[col] ?? ''}M${n(x - 2.6)} ${n(y)}q0 -4 2.6 -4q2.6 0 2.6 4Z`;
      heads += `M${n(x)} ${n(y - 4.6)}h0`;
      if ((i + seed) % 3 === 0) arms += `M${n(x - 2)} ${n(y - 2.6)}l-1.4 -4M${n(x + 2)} ${n(y - 2.6)}l1.4 -4`;
    });
    return a.pattern(32, 15, r(0, 0, 32, 15, '#3a2a86') + ln('M0 7.4H32M0 14.8H32', 0.9, '#8f86e0') + ln(arms, 1.3, '#c98a5a') + Object.entries(bodies).map(([col, d]) => p(d, col, 0.5)).join('') + ln(heads, 3.4) + ln(heads, 2.5, '#c98a5a'));
  };
  const [one, two] = [people(0), people(4)];
  back += p('M-2 34Q120 58 242 34V26Q120 50 -2 26Z', '#e4283f', 1.8) + ln('M-2 30Q120 54 242 30', 1.8, '#ffe27a', { 'stroke-dasharray': '.1 5' }) + p('M-2 35Q120 59 242 35V62Q120 80 -2 62Z', one, 1.6) + p('M-2 35Q120 59 242 35V40Q120 63 -2 40Z', '#1a1450', 0, INK, { opacity: 0.45 }) + p('M-2 62Q120 80 242 62V68Q120 86 -2 68Z', '#fff3da', 1.6) + mass(p(list(15, (i) => { const f = (x) => 62 + 18 * (1 - ((x - 120) / 122) ** 2) * 0.5; const x = -2 + i * 16.4; return i % 2 ? '' : `M${n(x)} ${n(f(x) + 0.8)}L${n(x + 8.2)} ${n(f(x + 8.2) + 0.8)}V${n(f(x + 8.2) + 5.2)}L${n(x)} ${n(f(x) + 5.2)}Z`; }).join(''), '#e5408b'), 2) + p('M-2 68Q120 86 242 68V93Q120 101 -2 93Z', two, 1.6);
  back += p('M-2 35Q120 59 242 35V62Q120 80 -2 62ZM-2 68Q120 86 242 68V93Q120 101 -2 93Z', '#1c1260', 0, INK, { opacity: 0.34 });
  // flags, balloons and lit phones above the heads
  const flag = (x, y, col, k = 1) => ln(`M${x} ${y}v-13`, 1.2) + p(`M${x} ${y - 13}q${k * 5} -3 ${k * 9} 0t${k * 4} 0v7q${k * -4} 2 ${k * -8} 0t${k * -5} 0Z`, col, 1);
  back += flag(14, 62, '#ffb01f') + flag(44, 80, '#19b3a6') + flag(66, 66, '#e5408b') + flag(196, 82, '#ffb01f', -1) + flag(218, 60, '#19b3a6', -1) + flag(230, 84, '#e4283f', -1) + mass(dots([[24, 50], [52, 56], [80, 86], [106, 78], [186, 60], [204, 52], [232, 48], [34, 86], [212, 88]], 2, '#fff')) + mass(dots([[24, 50], [52, 56], [80, 86], [186, 60], [204, 52], [212, 88]], 6, '#fff', 0), 1).replace(/stroke-width/, 'opacity=".25" stroke-width');
  // big screen
  const SCREEN = 'M96 36H132V60H96Z';
  back += p('M100 60V70H104V60ZM124 60V70H128V60Z', '#5a6ab8', 1) + p('M93 33H135V63H93Z', '#2a2f6a', 2) + p(SCREEN, '#0f1440', 1) + p('M96 36H132V60H96Z', a.pattern(3, 3, c(1.5, 1.5, 0.9, '#2a3f9a')));
  const lines = ln('M100 42h4M99 48h4M100 54h4M124 42h4M125 48h4M124 54h4', 1.6, '#ffe27a');
  const ballIcon = c(114, 48, 7.8, '#ff5a4a', 1.2) + p('M112.4 40.4L108.6 54L111 55.4L115.4 40.4Z', '#fff') + ln('M106.4 53.4L110.4 40.6M113.4 56L118 41.2', 1, '#ffd0c0', { 'stroke-dasharray': '1.4 1.2' }) + lines;
  const pawIcon = p('M114 47.6C118 47.6 121 51 119.6 54.4C118 57.4 116 55.4 114 55.4C112 55.4 110 57.4 108.4 54.4C107 51 110 47.6 114 47.6Z', '#ffd23f', 1.2) + [[106.6, 46.6], [111, 42.6], [117, 42.6], [121.4, 46.6]].map(([x, y]) => e(x, y, 2, 2.7, '#ffd23f', 1)).join('') + lines;
  back += egg ? cls('isball', ballIcon) + cls('ispaw', pawIcon) : ballIcon;
  back += p('M-2 92Q120 100 242 92V103Q120 111 -2 103Z', '#2456c8', 2) + times(12, (i) => { const x = 11 + i * 20, y = 97.6 + 8 * (1 - ((x - 120) / 122) ** 2) * 0.5; return i % 2 ? p(`M${x} ${n(y - 4)}l5 4l-5 4l-5 -4Z`, '#ffb01f', 0.9) + c(x, y, 1.6, '#e4283f') : dots([[x - 6, y], [x + 6, y]], 2.4, '#fff') + dots([[x, y - 2.2], [x + 2.2, y], [x, y + 2.2], [x - 2.2, y]], 3, '#ff6fa8') + dots([[x, y]], 2, '#ffe27a'); });
  const near = floodlight(a, 19, 104, 82, 1.05, 1, halo) + floodlight(a, 223, 104, 82, 1.05, -1, halo);

  back += crow(a, { shades: true })(107, 32.2, [-0.66, 0.66]);
  const extras = at(30, 25, 0.8, 24, p('M0 -11L10 0L0 11L-10 0Z', '#e5408b', 1.8) + p('M0 -11L10 0H0ZM0 11L-10 0H0Z', '#ffe27a', 0.8) + ln('M0 -11V11M-10 0H10', 1) + p('M0 11L-4 17H4Z', '#19b3a6', 1.2)) + ln('M27 33Q20 42 27 48T24 62', 1.1, '#fff');
  const sheet = p('M150 73L186 70L188 88Q184 91 180 88.6T171 90T162 90.6T152 92Z', '#fff', 1.6) + p('M179 70.6L186 70L188 88Q184 91 180.6 88.6Z', '#c5cbe4') + [[158, 81], [168, 80], [178, 79]].map(([x, y]) => dots(list(5, (i) => [x + Math.cos(i * 1.257) * 2.4, y + Math.sin(i * 1.257) * 2.4]), 2.6, '#e5408b') + dots([[x, y]], 2.2, '#ffe27a')).join('') + ln('M154 88Q170 86.6 185 84.6', 1.1, '#19b3a6', { 'stroke-dasharray': '3 2' }) + [[151, 72.6], [185, 69.6]].map(([x, y]) => ln(`M${x - 3} ${y + 8}L${x} ${y}`, 3) + ln(`M${x - 3} ${y + 8}L${x} ${y}`, 1.8, '#c98a5a') + c(x - 5, y + 2, 3, '#c98a5a', 1.2) + p(`M${x - 8} ${y + 1}q3 -5 6 0Z`, INK)).join('');
  // --- the ground
  let field = p('M-2 103Q120 111 242 103V182H-2Z', '#45b84a', 1.6) + mass(p('M-2 103L36 106L-2 122ZM70 107.6L98 108L30 182H-2V170ZM140 108L166 107.6L240 176V182H186ZM204 106L242 103V134Z', '#63d05a'), 2) + ln('M-2 113Q120 121 242 113', 3.4) + ln('M-2 113Q120 121 242 113', 1.8, '#fff', { 'stroke-dasharray': '6 4' });
  field += p('M112 110H128L226 182H88Z', '#ecc88a', 1.4) + mass(ln('M118 122h9M112 134h12M140 140h14M108 150h10M150 160h16M118 168h18M176 172h12M100 172h8', 1.2, '#c99a58') + ln('M124 128h8M128 150h12M160 170h10', 1.2, '#fff0c8'), 2) + ln('M104 156H192M106 146L94 182', 2, '#fff') + blades(a, 4, 236, 122, 180, 46, '#2f9440', 3.6, 1, (x, y) => x > 88 && x < 226) + blades(a, 4, 86, 124, 180, 14, '#a5ee7a', 3.6, 1);

  // --- the fielding side, in teal
  const kit = (o) => ({ cloth: OTHERS.one, legs: OTHERS.one, hem: -28, shoe: '#fff', trim: OTHERS.two, hat: 'cap', hatColor: OTHERS.two, ...o });
  const bowler = small(a, kit({ x: 40, y: 121, s: 0.42, line: 1.4, turn: 0.4, look: [0.4, -1], eyes: 'wide', mouth: 'shout', stache: 'thick', skin: C.skin[1], feet: [[-10, 0], [9, 0]], arms: { l: [-24, -92, 'open'], r: [24, -92, 'open'] }, cls: egg ? 'isb' : undefined }));
  const umpire = small(a, { x: 101, y: 131, s: 0.45, line: 1.5, cloth: '#fffaf0', legs: '#3a3a5a', hem: -24, hat: 'pakol', hatColor: '#fff3da', stache: 'handlebar', stacheColor: '#d9d4de', turn: 0.2, look: [-0.2, -1], eyes: 'open', mouth: 'flat', skin: C.skin[0], arms: { l: [-19, -30], r: [17, -36] }, cls: egg ? 'isu' : undefined });
  const glove = (x, y, rot) => at(x, y, 1, rot, p('M-7 6C-10 -2 -9 -9 -7 -12Q-5 -14 -3.6 -11.6Q-2 -15 .4 -12Q2.6 -14.6 4.2 -11Q6.6 -12.6 7.6 -9C8 -6 8.6 -4 11 -5Q13.6 -5 12 -1C10 4 7 7 5 8Z', '#ffd23f', 1.8) + p('M4 -10.6Q6.6 -12.6 7.6 -9C8 -6 8.6 -4 11 -5Q13.6 -5 12 -1C10 4 7 7 5 8H2Q8 0 4 -10.6Z', '#e0852a') + ln('M-3.6 -11.6V-3M.4 -12V-3.4M4.2 -11L4 -3.4', 1.1) + p('M-7.6 4L6.6 6.6L5.6 10.4L-7.6 8Z', OTHERS.two, 1.5));
  const keeper = figure(a, kit({ x: 203, y: 153, s: 0.74, line: 2.2, turn: -0.5, look: [-1, -1], eyes: 'wide', mouth: 'ooh', skin: C.skin[2], feet: [[-13, 0], [13, 0]], knees: [0.9, -0.9], arms: { l: [-22, -44, 'fist', { over: glove(-24, -46, -14) }], r: [18, -42, 'fist', { over: glove(17, -44, 20) }] } }));
  const pads = (xs, s = 1) => xs.map((x) => p(`M${x - 6.6 * s} -3V-29Q${x - 6} -36 ${x} -36Q${x + 6} -36 ${x + 6.6 * s} -29V-3Q${x} 0 ${x - 6.6 * s} -3Z`, '#fffaf0', 1.8) + p(`M${x + 2} -35Q${x + 6} -35 ${x + 6.6 * s} -29V-3L${x + 2.6} -1.6Z`, '#c5cbe4') + ln(`M${x - 6} -26H${x + 6}M${x - 6} -20H${x + 6}M${x - 6} -14H${x + 6}M${x - 6} -8H${x + 6}`, 0.9, '#8a90b8')).join('');

  // --- stumps with lamps in them
  const stump = (x) => p(`M${x - 2} 154V119H${x + 2}V154Z`, '#ffcf4a', 1.4) + p(`M${x + 0.4} 154V119H${x + 2}V154Z`, '#d8762a') + ln(`M${x - 1} 126v3M${x - 1} 134v3`, 1.2, '#fff');
  const wicket = e(178, 154, 12, 2, '#a8743a') + [170, 178, 186].map(stump).join('') + p('M168 119.6v-3h10v3ZM178 119.6v-3h10v3Z', '#ff4a3a', 1.2) + ln('M170 118.2h6M180 118.2h6', 1, '#ffe0b0');
  // keeper's spare helmet, already taken
  const helmet = at(222, 152, 0.8, 0, p('M-13 2C-15 -13 -7 -20 1 -20C10 -20 16 -12 14 2Q0 6 -13 2Z', OTHERS.two, 2) + p('M-9 1C-10 -8 -6 -12 1 -12C8 -12 11 -8 10 1Q0 4 -9 1Z', '#0f1440', 1.2) + p('M-6 1L-6.6 -10L-3 -7H3L6.6 -10L6 1Q0 4 -6 1Z', '#f4a04a', 1.3) + ln('M-4 -3q1.4 1.4 2.6 0M1.4 -3q1.4 1.4 2.6 0', 1) + p('M-1 -1h2l-1 1Z', C.pink) + ln('M-8 -17Q0 -21 8 -16', 1.4, '#6f9aff'));

  // --- the batsman
  const HERO = { x: 143, y: 155, s: 1.14 };
  const heroLook = { hat: 'cap', hatColor: TEAM.two, stache: 'handlebar', skin: C.skin[1], line: 2.9 };
  const bat = p('M-9 -49L-27 -58L-25 -62L-7 -53.4Z', '#3a2a86', 1.8) + ln('M-12 -53.6l-1.6 3.4M-17 -56l-1.6 3.4M-22 -58.6l-1.6 3.4', 1.1, '#ffb01f') + a.solid('M-26 -65L-31 -56L-62 -71Q-70 -76 -67 -82Q-64 -88 -56 -84Z', '#f6d08a', { w: 2.2, sh: '#b8762e', hi: '#fff3c8', inside: ln('M-30 -58L-62 -74', 1.2, '#c98a44') + p('M-38 -70.6L-36 -62.4L-42 -65.4L-44 -73.6Z', '#e4283f', 0.8) + p('M-49 -76L-47 -68L-51 -70L-53 -78Z', '#19b3a6', 0.8) + dots([[-58, -78]], 6, '#e5408b') + dots([[-58, -78]], 2.6, '#ffe27a') });
  const mitt = (x, y, rot) => at(x, y, 1, rot, p('M4 -6.4H9V6.4H4Z', TEAM.two, 1.7) + [-4.4, 0, 4.4].map((v) => p(`M-6 ${n(v - 2.4)}Q-8.4 ${n(v)} -6 ${n(v + 2.4)}H5V${n(v - 2.4)}Z`, '#fffaf0', 1.2)).join('') + p('M-3.6 -6.4H-.8V6.4H-3.6Z', '#ff8a7a'));
  const sunburst = c(-7, -48, 3.4, TEAM.two, 0.9) + ln(times(8, (i) => { const t = (i * Math.PI) / 4; return `M${n(-7 + Math.cos(t) * 4.6)} ${n(-48 + Math.sin(t) * 4.6)}l${n(Math.cos(t) * 2)} ${n(Math.sin(t) * 2)}`; }), 1.2, TEAM.two);
  const heroBody = (o) => figure(a, { ...HERO, ...heroLook, cloth: TEAM.one, legs: TEAM.one, trim: TEAM.two, shoe: '#fff', hem: -29, belly: 0.5, turn: -0.55, look: [-1, -1], eyes: 'open', mouth: 'grin', feet: [[-12, 0], [11, -1]], ...o });
  const chest = p('M-15.6 -44Q0 -39 15.6 -44L15.6 -40Q0 -35 -15 -40Z', TEAM.two, 1);
  const hero = dress(heroBody({ cls: egg ? 'ish' : undefined, arms: { r: [-9, -53, 'fist', { bend: 'in' }], l: [-19, -57, 'fist'] } }).replace(/<\/g>$/, ''), '') + pads([-10.5, 9.5]) + chest;
  const heroUp = `${hero}${egg ? '' : bat + mitt(-9, -52, 26) + mitt(-19, -57, 26)}</g>`;
  const swoosh = p('M96 128C76 118 62 98 66 72C70 92 84 108 104 116Z', '#fff', 0, INK, { opacity: 0.75 }) + p('M100 118C88 108 78 96 74 80C82 94 92 102 108 108Z', '#ffe27a', 0, INK, { opacity: 0.8 });
  const ball = a.stamp(c(0, 0, 6.4, '#fff', 1.8) + p('M4.8 -3A5.6 5.6 0 0 1 -3.4 4.4Q3 3.4 4.8 -3Z', '#b9c2de') + ln('M-3.4 -4.6Q1.4 -.6 2.2 5', 2.2, '#e4283f') + ln('M-5 -2.4Q-1.4 .4 -.6 5.2M-1 -5.4Q3.6 -2 4.6 3', 0.9, '#e4283f', { 'stroke-dasharray': '1.2 1' }));
  const trail = p('M60 17L70 23C68 38 70 50 74 62C62 50 58 34 60 17Z', '#ffd23f', 1.2) + p('M62 20L67 23C66 34 67 44 70 54C63 44 61 32 62 20Z', '#ff7a2e') + ln('M52 26l-3 10M78 24l2 9M50 44l0 7', 1.8, '#fff');
  // --- Moti
  const tail = ln('M-15 -5Q-27 -6 -26 -20', 7) + ln('M-15 -5Q-27 -6 -26 -20', 3.8, '#e8a24a');
  const moti = (o = {}) => dogSit(a, { tail: egg ? cls('istail', tail) : tail, head: at(0, 0, 1, o.up ?? -24, dogHead(a, { mouth: 'pant', look: [0.5, -1], ...o })), more: o.more });
  // a dhol for the front row
  const dhol = small(a, { x: 24, y: 176, s: 0.62, line: 1.9, cloth: '#e5408b', legs: '#fff3da', hat: 'pagri', hatColor: '#ffb01f', stache: 'handlebar', turn: 0.5, look: [0.6, -1], eyes: 'open', mouth: 'grin', skin: C.skin[3], arms: { l: [-24, -30], r: [25, -36] }, cls: egg ? 'isd' : undefined }).replace(/<\/g>$/, `${ln('M-14 -62L13 -34', 3)}${p('M-17 -42Q-20 -31 -16 -20H15Q20 -31 16 -42Z', '#e4283f', 2.2)}${ln('M-16 -40l5 18l5 -18l5 18l5 -18l5 18l5 -18', 1.4, '#ffe27a')}${e(-17, -31, 4.4, 11, '#fff3da', 2)}${e(16.4, -31, 4.4, 11, '#fff3da', 2)}</g>`);
  return { a, back: back + sheet, near: near + extras, field, bowler, umpire, keeper, wicket, helmet, heroUp, heroBody, heroLook, HERO, pads, chest, bat, mitt, swoosh, ball, trail, moti, dhol, ballIcon };
}
if ('faisalabad-iqbal-stadium'.includes(wanted)) {
  const q = stadium(), { a } = q;
  a.save(q.back + q.near + q.field + q.bowler + q.swoosh + q.umpire + q.trail + q.ball(65, 17, 1.05) + q.helmet + q.keeper + q.wicket + q.heroUp + q.dhol + at(66, 168, 0.95, 0, q.moti()));
}
// The joke: everybody waits for the catch of the year, and Moti is the only one who takes it.
if ('faisalabad-iqbal-stadium-egg'.includes(wanted)) {
  const END = 2600, CATCH = 900, LAND = 1220, OUT = 1420;
  const q = stadium(true), { a, HERO, heroLook } = q;
  const css = {};
  // the ball: up out of the picture, down towards the fielder's hands
  css.isfly = { ease: 'linear', stops: [[0, ON + tf(65, 17)], [150, ON + tf(56, -6, 200)], [230, ON + tf(52, -20, 300)], [420, ON + tf(56, -20, 300)], [640, ON + tf(68, 14, 640)], [800, ON + tf(78, 48, 860)], [CATCH, ON + tf(83, 72, 980)], [CATCH + 6, OFF + tf(83, 72, 980)], [END, OFF + tf(83, 72, 980)]] };
  css.istrail = { ease: 'linear', stops: [[0, 'opacity:1'], [160, 'opacity:0'], [END, 'opacity:0']] };
  css.isswoosh = { ease: 'linear', stops: [[0, 'opacity:1'], [240, 'opacity:0'], [END, 'opacity:0']] };
  // Moti in three parts: sits and stares, flies, sits like a champion
  const REST = [66, 168];
  css.ism1 = { origin: REST, stops: [[0, ON + tf()], [420, ON + tf()], [560, ON + tf(0, 3, 0, [1.08, 0.88])], [640, ON + tf(0, 0)], [646, OFF + tf()], [END, OFF + tf()]] };
  css.istail = { origin: [-15, -5], ease: 'linear', stops: [[0, tf()], ...list(6, (i) => [90 + i * 90, tf(0, 0, i % 2 ? -14 : 16)]), [660, tf()], [END, tf()]] };
  css.ism2 = { ease: 'linear', stops: [[0, OFF + tf(48, 150, -34)], [636, OFF + tf(48, 150, -34)], [642, ON + tf(48, 150, -34)], [780, ON + tf(52, 116, -26)], [CATCH, ON + tf(56, 98, -14)], [1040, ON + tf(62, 104, 6)], [LAND - 6, ON + tf(68, 142, 24)], [LAND, OFF + tf(68, 142, 24)], [END, OFF + tf(68, 142, 24)]] };
  css.isj1 = until(CATCH, END); css.isj2 = from(CATCH, END);
  const inTeeth = q.ball(26, -4, 0.92);
  const leap = at(0, 0, 0.95, 0, cls('isj1', dogLeap(a, dogHead(a, { mouth: 'bite', look: [1, -0.8] }))) + cls('isj2', dogLeap(a, dogHead(a, { mouth: 'ball', ball: inTeeth, eye: 'happy' }))));
  css.ism3 = { origin: REST, stops: [[0, OFF + tf()], [LAND - 6, OFF + tf()], [LAND, ON + tf(0, 4, 0, [1.16, 0.78])], [1330, ON + tf(0, -5, 0, [0.95, 1.08])], [1430, ON + tf()], [2050, ON + tf()], [2130, ON + tf(0, 3, 0, [1.06, 0.93])], [2230, ON + tf()], [END, ON + tf()]] };
  const COLS = ['#ff8a1e', '#ffd23f', '#e5408b'];
  const garland = [0, 1, 2].map((k) => dots(list(12, (i) => { const u = (i / 11) * Math.PI; return [2 - Math.cos(u) * 13.6, -27 + Math.sin(u) * 19]; }).filter((_, i) => i % 3 === k), 6, INK) + dots(list(12, (i) => { const u = (i / 11) * Math.PI; return [2 - Math.cos(u) * 13.6, -27 + Math.sin(u) * 19]; }).filter((_, i) => i % 3 === k), 4.4, COLS[k])).join('') + p('M-2 -6L0 5H5L6 -6Z', '#2fae5a', 1.4) + c(2, -7.6, 5, '#e4283f', 1.6) + c(2, -7.6, 2, '#ffe27a');
  css.isgar = { origin: [2, -27], stops: [[0, OFF + tf(0, -60)], [1780, OFF + tf(0, -60)], [1790, ON + tf(0, -60)], [2060, ON + tf(0, 3)], [2160, ON + tf(0, -3)], [2260, ON + tf()], [END, ON + tf()]] };
  const champion = cls('ism3', at(...REST, 0.95, 0, q.moti({ mouth: 'ball', ball: inTeeth, eye: 'happy', up: -12, more: cls('isgar', garland) })));
  const burst = p(times(18, (i) => { const t = (i * Math.PI) / 9, d = i % 2 ? 12 : 22; return `${i ? 'L' : 'M'}${n(Math.cos(t) * d)} ${n(Math.sin(t) * d)}`; }) + 'Z', '#ffe27a', 2) + c(0, 0, 8, '#fff');
  css.isbang = { stops: [[0, OFF + tf(83, 72, 0, 0.2)], [CATCH - 6, OFF + tf(83, 72, 0, 0.2)], [CATCH, ON + tf(83, 72, 0, 0.5)], [1000, ON + tf(83, 72, 20, 1.15)], [1120, OFF + tf(83, 72, 30, 1.3)], [END, OFF + tf(83, 72, 30, 1.3)]] };
  const dust = p('M-22 2Q-26 -6 -18 -7Q-14 -13 -8 -8Q-2 -13 4 -8Q12 -13 15 -7Q24 -7 21 2Z', '#d9f2b0', 1.6);
  css.isdust = { origin: [66, 168], stops: [[0, OFF], [LAND - 6, OFF + tf(0, 0, 0, 0.5)], [LAND, ON + tf(0, 0, 0, 0.6)], [1360, ON + tf(0, 0, 0, 1.4)], [1480, OFF + tf(0, 0, 0, 1.6)], [END, OFF + tf(0, 0, 0, 1.6)]] };
  // the fielder runs under it with both hands ready, and keeps them there with nothing in them
  css.isb1 = { origin: [40, 121], ease: 'linear', stops: [[0, tf()], [380, tf()], [470, tf(5, -3, -3)], [560, tf(10, 0, 3)], [650, tf(15, -3, -3)], [740, tf(20, 0)], [CATCH, tf(20, 0)], [END, tf(20, 0)]] };
  const look = (o) => at(0, -80, 1, 0, head(a, { hat: 'cap', hatColor: OTHERS.two, stache: 'thick', skin: C.skin[1], lw: 2, ...o }));
  css.isbh = until(CATCH + 40, END); css.isb2 = from(CATCH + 40, END);
  const bowler = cls('isb1', swapHead(q.bowler, 'isb', cls('isb2', look({ turn: 0.4, look: [0.5, 1.2], eyes: 'wide', mouth: 'ooh' }))));
  // the umpire has no doubt
  css.isul = until(OUT, END); css.isfing = from(OUT, END);
  const finger = at(-12.5, -57, 1.3, 0, arm(a, [-0.1, 0], [-7, -28], { cloth: '#fffaf0', skin: C.skin[0], hand: 'point', lw: 2 }));
  css.isu1 = { origin: [101, 131], stops: [[0, tf()], [OUT - 20, tf()], [OUT + 70, tf(0, -6)], [OUT + 170, tf()], [2000, tf()], [2080, tf(0, -4)], [2160, tf()], [END, tf()]] };
  const umpire = cls('isu1', dress(q.umpire, cls('isfing', finger)));
  // the batsman watches his six come back as a bone
  css.ish1 = until(OUT + 120, END); css.ish2 = from(OUT + 120, END);
  const shocked = q.heroBody({ arms: { l: [-19, -80, 'open'], r: [18, -80, 'open'] }, turn: -0.3, look: [-1, 0.9], eyes: 'wide', brow: 0, mouth: 'ooh' }).replace(/<\/g>$/, `${q.pads([-10.5, 9.5])}${q.chest}</g>`);
  css.ishk = { origin: [143, 155], ease: 'linear', stops: [[0, tf()], [OUT + 120, tf()], ...list(6, (i) => [OUT + 200 + i * 80, tf(0, 0, i % 2 ? 1.6 : -1.6)]), [2120, tf()], [END, tf()]] };
  css.isbat = { origin: [-40, -66], stops: [[0, OFF + tf()], [OUT + 114, OFF + tf()], [OUT + 120, ON + tf()], [OUT + 420, ON + tf(42, 82, -24)], [OUT + 500, ON + tf(42, 77, -32)], [OUT + 580, ON + tf(42, 82, -28)], [END, ON + tf(42, 82, -28)]] };
  const bat = at(HERO.x, HERO.y, HERO.s, 0, cls('isbat', q.bat));
  // the screen, the dhol, the paper rain
  css.isball = until(LAND, END); css.ispaw = from(LAND, END);
  css.isdr = { origin: [12.5, -57], ease: 'linear', stops: [[0, tf()], [1240, tf()], ...list(12, (i) => [1330 + i * 90, tf(0, 0, i % 2 ? 4 : -16)]), [END, tf()]] };
  css.isdl = { origin: [-12.5, -57], ease: 'linear', stops: [[0, tf()], [1240, tf()], ...list(12, (i) => [1330 + i * 90, tf(0, 0, i % 2 ? 16 : -4)]), [END, tf()]] };
  const paper = (k) => ['#ffe27a', '#ff6fa8', '#5fe0d0', '#fff'].map((col, j) => p(list(9, (i) => { const x = a.between(34, 206), y = a.between(4, 92), t = a.between(0, 3), d = [Math.cos(t) * 2.6, Math.sin(t) * 2.6]; return `M${n(x - d[0])} ${n(y - d[1])}L${n(x + d[1] * 0.6)} ${n(y - d[0] * 0.6)}L${n(x + d[0])} ${n(y + d[1])}L${n(x - d[1] * 0.6)} ${n(y + d[0] * 0.6)}Z`; }).join(''), col, 0.7)).join('');
  css.isr1 = { ease: 'linear', stops: [[0, OFF + tf(0, -110)], [LAND, OFF + tf(0, -110)], [LAND + 10, ON + tf(0, -110)], [2300, ON + tf(4, 0)], [END, ON + tf(4, 4)]] };
  css.isr2 = { ease: 'linear', stops: [[0, OFF + tf(0, -130)], [1500, OFF + tf(0, -130)], [1510, ON + tf(0, -130)], [END, ON + tf(-4, 0)]] };
  // man of the match: a cup with the right thing in it
  const bone = 'M-2 -8L-1 6H2.4L3 -8Q8 -9 6.6 -13Q4 -16 .8 -13Q-3 -16.4 -5.6 -13Q-6.6 -9 -2 -8Z';
  const cup = at(4, -23, 1, 14, p(bone, '#fffdf4', 1.6)) + at(-4, -22, 0.86, -16, p(bone, '#fffdf4', 1.6)) + p('M-10 -20C-20 -20 -18 -8 -8 -8M10 -20C20 -20 18 -8 8 -8', null, 4.6) + ln('M-10 -20C-20 -20 -18 -8 -8 -8M10 -20C20 -20 18 -8 8 -8', 2.4, '#ffd23f') + a.solid('M-11 -23H11C11 -10 7 -5 2.4 -4V1H8V6H-8V1H-2.4V-4C-7 -5 -11 -10 -11 -23Z', '#ffd23f', { w: 2, sh: '#e08a1e', hi: '#fff6b8' }) + p('M0 -19l1.5 3l3.4 .4l-2.4 2.4l.6 3.4l-3.1 -1.6l-3.1 1.6l.6 -3.4l-2.4 -2.4l3.4 -.4Z', '#e4283f', 0.8);
  css.iscup = { stops: [[0, OFF + tf(110, 60)], [1900, OFF + tf(110, 60)], [1910, ON + tf(110, 60)], [2160, ON + tf(110, 174, 0, [1.04, 0.8])], [2260, ON + tf(110, 164, 0, [0.88, 1])], [2360, ON + tf(110, 172, 0, 0.94)], [END, ON + tf(110, 172, 0, 0.94)]] };
  a.save(q.back + q.near + cls('isr1', paper(0)) + q.field + bowler + cls('isswoosh', q.swoosh) + umpire + cls('istrail', q.trail) + cls('isfly', q.ball(0, 0, 1.05)) + q.helmet + q.keeper + q.wicket + cls('ish1', q.heroUp + at(HERO.x, HERO.y, HERO.s, 0, q.bat + q.mitt(-9, -52, 26) + q.mitt(-19, -57, 26))) + cls('ish2', cls('ishk', shocked)) + bat + q.dhol + cls('isdust', at(66, 170, 1, 0, dust)) + cls('ism1', at(...REST, 0.95, 0, q.moti())) + champion + cls('ism2', leap) + cls('isbang', burst) + cls('iscup', cup) + cls('isr2', paper(1)), motion(END, css));
}
