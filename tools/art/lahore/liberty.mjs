import { C, INK, MOVES, SKIN, act, at, bulbs, c, dots, e, flower, hand, head, l, later, limb, lite, p, person, r, range, rng, until } from '../kit-a.mjs';
import { drops, figure, glasses, longHair } from './parts.mjs';

// ---------- Liberty Market: neon night, and the biggest gol gappa in Lahore ----------
export default function liberty(s, joke) {
  const rand = rng(5);
  const neon = (d, col, w = 2) => l(d, col, w + 3.4, 'opacity=".25"') + l(d, col, w) + l(d, '#fff', w * 0.36);
  let back = r(0, 0, 240, 120, s.lin([[0, '#0a1038'], [0.5, '#33206e'], [1, '#7a2f7e']])) + dots(Array.from({ length: 16 }, () => [rand() * 240, rand() * 12]), 0.8, '#fff6c8');
  // shop fronts curving round the circle
  const front = (x, y, w, col, sign) => r(x, y, w, 128 - y, col, 1.4) + r(x - 1, y - 3, w + 2, 4, lite(col, 0.25), 1) + r(x + 2, y + 5, w - 4, 20, '#150f33', 1.2, 1.6) + sign + r(x + 3, y + 32, w - 6, 60, '#ffdf9a', 1.2) + r(x + 3, y + 32, w - 6, 60, s.lin([[0, '#fff3c4', 0.9], [1, '#ff9a4a', 0.5]])) + l(`M${x + w / 2},${y + 32} v60`, INK, 1);
  const shoe = at(24, 28, 1, 0, neon('M-10,-6 Q-6,2 2,3 Q9,4 10,8 H1 L-7,0 L-8,8', '#ff5fae'));
  const cone = at(72, 23, 1, 0, neon('M-5,1 L0,11 L5,1Z', '#ffc23a') + neon('M-6,0 Q-7,-7 0,-8 Q7,-7 6,0Z', '#ff7fb8'));
  const bang = at(168, 22, 1, 0, neon('M-9,0 a5.4,7 0 1 0 10.8,0 a5.4,7 0 1 0 -10.8,0 M-2,0 a5.4,7 0 1 0 10.8,0 a5.4,7 0 1 0 -10.8,0', '#ffe14a', 1.7));
  const lips = at(215, 28, 1, 0, neon('M-10,0 Q-5,-7 0,-3 Q5,-7 10,0 Q5,7 0,7 Q-5,7 -10,0Z M-9,0 Q0,3 9,0', '#ff4a5e', 1.7));
  back += front(1, 14, 46, '#2f6fb0', shoe) + front(50, 9, 42, '#1f8f86', cone) + front(148, 8, 42, '#a8327a', bang) + front(193, 14, 46, '#c2562e', lips);
  // shop windows: suits on dummies. One of the dummies is a cat.
  const suit = (x, y, k, a, b) => at(x, y, k, 0, l('M0,0 v8', INK, 1.4) + p('M-6,-26 Q0,-22 6,-26 L9,-20 L6,-17 L10,0 H-10 L-6,-17 L-9,-20Z', a, 1.2) + l('M-9.4,-2 H9.4 M-3,-24 L0,-18 L3,-24', b, 1.4) + dots([[-3, -12], [3, -12], [0, -8]], 1.5, b) + e(0, -30, 2.8, 3.6, '#f3d8b8', 1));
  back += suit(13, 96, 1, C.rani, C.gold) + suit(35, 96, 1, C.par, C.gold) + suit(61, 90, 0.95, C.cob, C.cream) + suit(180, 90, 0.95, '#8a4be0', C.gold) + suit(226, 94, 1, C.teal, C.gold) + at(207, 100, 1.05, 0, p('M-8,0 C-12,-10 -6,-16 -4,-17 C-7,-20 -7,-26 -6,-29 L-3,-26 H3 L6,-29 C7,-26 7,-20 4,-17 C6,-16 12,-10 8,0Z', '#4a3f5e', 1.5), dots([[-2.6, -22], [2.6, -22]], 2.8, '#ffe14a', 0.4), l('M-2.6,-23.4 v2.8 M2.6,-23.4 v2.8', INK, 0.8), p('M-1,-19.8 h2 l-1,1.2Z', C.rani), r(-6, -12, 5, 7, C.cream, 0.7), l('M-3.4,-17 v5 M-5,-9 h3', C.ver, 0.8));
  back += bulbs(s, -4, 44, 120, 34, 6, 9, { cols: ['#ffe27a', '#ff8fc0', '#8fe8ff', '#b8ff9a'], s: 0.9, glow: 6 }) + bulbs(s, 120, 34, 244, 44, 6, 9, { cols: ['#8fe8ff', '#ffe27a', '#ff8fc0', '#b8ff9a'], s: 0.9, glow: 6 });
  back += person({ x: 88, y: 122, s: 0.82, dir: 1, top: '#8a4be0', bottom: C.cream, walk: 2, fem: true, head: { hair: 'braid' } }) + person({ x: 160, y: 122, s: 0.8, dir: -1, top: C.gold, bottom: C.cob, walk: 2, head: { mo: true } });

  // ---- vendor, clay water pot
  const vendor = (y, o, near) => figure(s, { x: 47, y, s: 0.92, dir: 1, light: 1, skin: SKIN.brown, top: C.gold, shade: C.marD, w: 2.8, legs: false, vest: C.parD, near, far: { at: [[26, 42], [27, 24]], hand: 'open', turn: -60, short: 0.5, cuff: C.ver }, inside: l('M0,24 V60', C.marD, 1),
    face: { mo: 'curl', hairC: '#20120f', mouth: 'grin', eyes: 'open', gaze: [1, 0], hair: (h) => p('M-9.4,3 C-11,-1 -10.6,-5 -9,-7 L-6.4,-8 C-7.2,-4 -7,-1 -7,1 C-7.4,2.4 -8.4,3 -9.4,3Z', h, 0.8) + p('M-10.4,-5 L-8,-17 Q2,-21 10.6,-16 L11,-6.4 Q0,-11.4 -10.4,-5Z', '#fffaf0', 1.5) + l('M-9.6,-8.4 Q0,-14 11,-9.4', C.ver, 1.6) + l('M-3,-18 v6 M3,-18.6 v6', '#c9bda8', 0.8), ...o } });
  const pot = s.form('M22,104 C10,112 12,134 24,138 H52 C64,134 66,112 54,104Z', '#c9693a', [p('M44,100 C52,114 50,130 40,140 H70 V100Z', '#7a3324', 0, INK, 'opacity=".55"'), p('M8,112 Q38,124 68,112 V121 Q38,133 8,121Z', C.ver, 1), dots(Array.from({ length: 8 }, (_, i) => [14 + i * 7, 118.6 + Math.sin(i / 2.3) * 4]), 1.8, C.gold), l('M20,112 q-3,10 2,18', '#ffc08a', 2.4)], 3) + e(38, 104, 17, 4.6, '#e8844a', 2.4) + e(38, 104.6, 13, 2.8, '#4a8a3a', 1) + l('M30,104.4 q3,-1.6 6,0 M40,105.6 q3,-1.4 6,0', '#a8e07a', 1) + dots([[34, 105.6], [43, 103.8], [38, 106]], 1.4, '#e4f7a8');

  // ---- a gol gappa: golden shell, a hole, green water
  const golSmall = s.sym('gol', () => c(0, 0, 5, '#eaa844', 1.3) + p('M1,-4.8 A5,5 0 0 1 0,5 Q4,0 1,-4.8Z', '#b06a1c', 0, INK, 'opacity=".6"') + e(-1.8, -2, 1.4, 1, '#ffe6a0', 0, INK, -30) + dots([[0.6, 1.4], [-2, 2], [2.4, -0.6]], 0.8, '#b06a1c'));
  const big = at(97, 78, 1, 0, s.form('M0,-13 C9,-13 14,-6 13.6,1 C13,9 7,13.6 0,13.6 C-8,13.6 -13.6,8 -13.6,0 C-13.6,-7 -8,-13 0,-13Z', '#f0ad42', [p('M4,-14 C10,-4 8,8 -4,15 H16 V-14Z', '#b8691c', 0, INK, 'opacity=".55"'), e(-6, -4, 3.4, 2.2, '#ffeaa8', 0, INK, -34), dots([[-7, 4], [-3, 8], [3, 5], [8, 0], [9, 6], [-1, 2], [-9, 0]], 1.2, '#b8691c')], 2.8), p('M-7,-9 L-3,-12.4 L0,-9.6 L4,-12.6 L8,-8.6 Q4,-5 0,-5 Q-5,-5 -7,-9Z', '#3a6a2a', 1.6), p('M-5,-9 Q0,-11.4 6,-8.6 Q2,-6 -1,-6.2Z', '#8fd05a'), dots([[-1, -8.2], [2.4, -8.6]], 1.6, '#fff3c0'), l('M-9,-5 q-1.6,4 -.6,7 M9.6,-5 q1,3 0,5', '#8fd05a', 1.8), dots([[-9.6, 5]], 2, '#8fd05a'));

  // ---- the girl
  const maroon = [C.rani, C.raniD];
  const gx = 130, gy = 62, gs = 1.9;
  const body = s.form('M118,86 C104,89 93,94 90,106 L84,140 H178 L172,106 C168,94 158,89 144,86Z', '#2f73d8', [p('M146,84 C154,100 152,120 160,142 H190 V84Z', '#1a3f96', 0, INK, 'opacity=".7"'), p('M118,84 L130,108 L144,84Z', maroon[0], 1.6), dots([[126, 92], [131, 97], [136, 92], [131, 91]], 1.6, C.gold), l('M118,87 L128,110 L122,140 M144,87 L133,110 L138,140', '#ffd34d', 1.2, 'stroke-dasharray="2 1.4"'), p('M118,86 L128,110 L116,106 L112,90Z M144,86 L133,110 L146,107 L152,91Z', '#5a9af0', 1.4), r(102, 112, 12, 10, '#5a9af0', 1.2, 1), at(153, 118, 0.62, 10, s.put(flower(s, C.ver, C.gold), 0, 0, 0.8)), c(107, 104, 2.6, C.gold, 0.8), l('M105.8,104.4 q1.2,1.2 2.4,0', INK, 0.6)], 3.2) + p('M122,78 H140 L143,88 Q131,97 119,88Z', SKIN.wheat[1], 2) + p('M122,82 Q130,88 140,80 L142,87 Q131,94 121,88Z', SKIN.wheat[0]);
  const wide = p('M-2,6.4 Q3.6,3.6 9,6 Q10.6,15 3.8,15.4 Q-3.4,15 -2,6.4Z', '#5d1018', 1.3) + p('M-1,6.8 Q3.6,4.6 8.4,6.4 L8,8.4 Q3.4,7 -.6,8.8Z', '#fffaf0') + p('M-.4,13 Q3.8,9.6 8,12.6 Q6.4,15 3.8,14.9 Q1,14.8 -.4,13Z', '#e5596a');
  const face = (o) => head(s, { x: gx, y: gy, s: gs, dir: -1, light: 1, skin: SKIN.wheat, fem: true, w: 1.7, blush: 0.5, ...longHair('#5a2a1a', 24), mouth: wide, eyes: 'wide', gaze: [0.8, 0.9], brow: -0.6, face: glasses('#0d5c66'), extra: '', ...o });
  const ear = at(150, 74, 1, 0, c(0, 0, 1.6, C.gold, 0.8), p('M-3.4,6 Q0,-2 3.4,6Z', C.gold, 1), dots([[-2.6, 8], [0, 8.4], [2.6, 8]], 1.6, '#fff', 0.4));
  const armUp = limb([[98, 106], [82, 122], [94, 98]], 13, '#2f73d8', { ink: 2.2, shade: '#1a3f96', side: 1 });
  const holding = at(94.6, 98, 1.55, -84, hand('pinch', SKIN.wheat, 1.2)) + l('M88,100 l13,2', INK, 5) + l('M88,100 l13,2', C.gold, 3) + l('M89,100.2 l11,1.7', C.ver, 1, 'stroke-dasharray=".1 2"');

  // ---- cousin who films everything
  const friend = (o, y = 66) => figure(s, { x: 192, y, s: 0.9, dir: -1, light: 1, skin: SKIN.tan, top: C.ver, shade: C.verD, w: 2.8, legs: false, collar: C.gold, inside: p('M-26,42 H26 V49 H-26Z', C.gold, 1), far: { at: [[22, 44], [19, 21]], hand: 'grip', turn: -80 }, near: { at: [[-10, 48], [14, 40]], hand: 'grip', hold: at(3, -1, 1, 40, s.put(golSmall, 0, 0, 0.9)) }, face: { hair: 'short', mouth: 'grin', eyes: 'open', gaze: [0.9, 0.2], mo: 'thin', ...o } }) + at(174, y + 14, 1, -8, r(-6, -9, 12, 19, '#1b1730', 1.6, 2), c(2.6, -5.6, 1.5, '#6fd0ff', 0.6), c(2.6, -1.8, 1.1, '#3a3560', 0.5), c(-2.6, -5.6, 0.9, C.ver));

  // ---- the counter, trays, glass case
  const tile = s.pat(16, 16, r(0, 0, 16, 16, '#d8322a') + p('M8,0 L16,8 L8,16 L0,8Z', C.gold) + p('M8,3.4 L12.6,8 L8,12.6 L3.4,8Z', C.cob) + c(8, 8, 1.8, C.cream) + dots([[0, 0], [16, 0], [0, 16], [16, 16]], 3, C.cream));
  const pile = [0, 1, 2].map((row) => range(5 - row, (i) => s.use(golSmall, 176 + row * 5 + i * 10, 124 - row * 8.4))).join('') + s.use(golSmall, 191, 98.6) + s.use(golSmall, 201, 99);
  const bowl = (x, y, col, top) => p(`M${x - 11},${y} H${x + 11} Q${x + 9},${y + 9} ${x + 4},${y + 9} H${x - 4} Q${x - 9},${y + 9} ${x - 11},${y}Z`, col, 1.8) + e(x, y, 11, 2.8, top, 1.4) + l(`M${x - 8},${y + 3} q1,3 3,4`, '#fff', 1.2, 'opacity=".7"');
  const counter = pile + r(168, 90, 56, 40, '#bfeaff', 0, 2, INK, 'opacity=".22"') + r(168, 90, 56, 40, 'none', 2, 2) + l('M172,94 V120 M176,94 V106', '#fff', 1.6, 'opacity=".8"') + r(-4, 129, 248, 5.4, '#ffe0a0', 2) + r(-4, 134.4, 248, 50, tile, 2) + bowl(84, 120, C.cream, '#f0c04a') + dots([[78, 119.6], [82, 120.6], [87, 119.4], [90, 120.6], [84.4, 119]], 1.9, '#b8691c') + bowl(110, 121, C.teal, '#7a2a1a') + bowl(136, 121, C.gold, '#5aa83a') + dots([[131, 120.6], [137, 121.6], [141, 120.4]], 1.6, '#c8f08a') + at(154, 128, 0.9, 0, p('M-4,0 L-5,-15 H5 L4,0Z', '#dff6ff', 1.4, INK, 'opacity=".9"'), p('M-4,-1 L-4.6,-9 H4.6 L4,-1Z', '#6fd0ff'));
  // one gol gappa has made a run for it
  const runner = at(66, 129, 0.9, 0, l('M-2,-1 l-3,1 M2,-1 l3,1 M-4,-8 l-3,-2 M4.4,-8 l3,-3', INK, 1.1), s.use(golSmall, 0, -6), dots([[-1.4, -7], [2, -7]], 1.4, INK), l('M-.8,-4 q1.2,1 2.4,0', INK, 0.7));

  const serve = { at: [[-24, 46], [2, 44]], hand: 'pinch', short: 0.5, hold: at(8, -5, 1, 0, s.put(golSmall, 0, 0, 1.1)), cuff: C.ver };
  if (!joke) return s.out([back, vendor(62, {}, serve), friend({}), pot, body, face({}), ear, big, armUp, holding, counter, runner]);

  // ---- the joke: "less spicy, please"
  const HOT = ['#e8432c', '#a31f1c', '#ff8f6a'];
  const chew = c(0, 8.4, 3.6, SKIN.wheat[2], 0.8) + l('M2.6,9 q2,-1.4 4,.2', '#5d1a14', 1.3);
  const flame = (col, k, w) => at(0, 0, k, 0, p('M2,-4 C-8,-12 -14,-10 -20,-20 C-21,-13 -25,-13 -29,-15 C-31,-21 -39,-22 -46,-29 C-45,-21 -48,-17 -55,-17 C-61,-16 -66,-13 -76,-15 C-69,-10 -67,-6 -70,-1 C-66,0 -62,2 -64,9 C-56,5 -50,7 -47,15 C-43,8 -36,7 -30,14 C-28,7 -20,8 -15,12 C-13,7 -4,8 2,4Z', col, w));
  const fire = at(113, 79, 1, 26, flame(C.ver, 1.04, 2.8), at(-1, 0, 1, 0, flame(C.mar, 0.76, 0)), at(-2, 0, 1, 0, flame('#ffe14a', 0.5, 0)), at(-2, 0, 1, 0, flame('#fffbe0', 0.26, 0)), dots([[-84, -12], [-80, 6], [-62, -30], [-56, 20]], 2.6, C.mar, 0.8));
  const steam = (d) => at(d > 0 ? 150 : 108, 52, [d, 1], -24, p('M0,-2 L12,-5 C13,-11 21,-12 23,-8 C28,-14 38,-9 36,-3 C42,-1 40,8 34,7 C32,12 24,12 22,7 C17,10 12,7 12,4 L0,2Z', '#fff', 2), l('M6,0 h7 M17,-3 q3,-3 6,-1 M27,-4 q4,-3 7,1 M19,4 q3,2 6,-1', '#a9b8dc', 1.2));
  const skewer = { at: [[8, 40], [26, 22]], hand: 'grip', turn: -96, short: 0.5, cuff: C.ver, hold: at(3, 0, 1.25, 0, l('M-4,0 H30', INK, 2.6), l('M-4,0 H30', '#e8eef8', 1.1), p('M7,-3.4 h5.4 v6.8 h-5.4Z M19,-3.4 h5.4 v6.8 h-5.4Z', '#8a3a1c', 1), c(15.7, 0, 2.8, C.ver, 0.9), c(27, 0, 2.2, C.par, 0.9)) };
  return s.out([back, until(1.45, vendor(62, {}, serve)), later(1.45, act('duck', vendor(82, { mouth: 'smile', eyes: 'happy' }, skewer))), until(1.3, friend({})), later(1.3, friend({ eyes: 'wide', mouth: 'shout', mo: undefined, brow: 2 })), pot, body,
    until(0.55, face({})), later(0.55, until(1.15, act('chew', face({ mouth: chew, eyes: 'happy' })))), later(1.15, until(1.45, act('shake', face({ skin: HOT, mouth: 'flat', eyes: 'wide', gaze: [0, 0], brow: 3 })))), later(1.45, act('blow', face({ skin: HOT, mouth: wide, eyes: 'wide', gaze: [0.2, 0.4], brow: 3 }))),
    ear, until(0.5, act('eat', big)), armUp, holding, counter, runner, later(1.2, act('puff', steam(1), steam(-1))), later(1.45, act('fire', fire)), later(1.6, drops([[112, 34, 1.1], [150, 30, 1.1], [158, 40, 0.9]]))], `${MOVES}
    .eat{transform-origin:97px 78px;animation:eat .4s .2s ease-in both}@keyframes eat{to{transform:translate(25px,2px) scale(.55)}}
    .chew{transform-origin:130px 84px;animation:chew .2s .55s 3 ease-in-out both}@keyframes chew{50%{transform:scale(1.02,.96)}}
    .shake{animation:shake .1s 1.15s 3 both}@keyframes shake{50%{transform:translateX(2px)}}
    .blow{transform-origin:140px 92px;animation:blow .3s 1.45s ease-out both}@keyframes blow{from{transform:rotate(9deg)}to{transform:rotate(-2deg)}}
    .fire{transform-origin:113px 79px;animation:fire 1.1s 1.45s ease-out both}@keyframes fire{0%{transform:scale(.05,.2)}25%{transform:scale(1.08,1.1)}45%{transform:scale(.94,.9)}65%{transform:scale(1.05,1.08)}85%{transform:scale(.97,.95)}100%{transform:none}}
    .puff{transform-origin:128px 56px;animation:puff .5s 1.2s ease-out both}@keyframes puff{from{transform:scale(.4);opacity:0}}
    .duck{animation:duck .25s 1.45s ease-out both}@keyframes duck{from{transform:translateY(-20px)}}`);
}
