import { C, INK, MOVES, SKIN, act, arch, at, bird, bricks, bubble, c, dark, dots, e, hand, jaali, l, later, lite, mix, p, pop, r, range, rng, until } from '../kit-a.mjs';
import { drip, figure, glasses, plank, puff } from './parts.mjs';

const PINK = ['#f0579b', '#a3205d', '#ff9cc8'];
// ---------- Ichhra Bazaar: the dupatta dyer at noon, and a father who came in white ----------
export default function ichhra(s, joke) {
  const rand = rng(8);
  let sky = r(0, 0, 240, 60, s.lin([[0, '#1d8fe0'], [1, '#a5e6f5']])) + puff(20, 20, 0.8) + puff(150, 14, 1) + bird(92, 8, 0.5, '#fff') + bird(100, 11, 0.4, '#fff');
  // roofs over the yard wall
  sky += p('M0,40 V24 H16 V18 H30 V28 H44 V40Z M196,40 V22 H214 V14 H228 V26 H240 V40Z', '#f2b07a', 0.9) + p('M0,40 V30 H8 V40Z M22,24 h5 v6 h-5Z M202,28 h5 v6 h-5Z M218,20 h5 v7 h-5Z', '#8a4a5a') + r(33, 20, 8, 8, '#4f8fc0', 0.8, 1) + l('M221,14 V5 M217,7 h8 M218,10 h6', '#8a4a5a', 0.8);

  // ---- old painted wall with shelves of colour
  const wall = '#6fcac4', wallD = '#3f9aa0';
  let back = r(-2, 38, 244, 98, wall, 1.8) + r(-2, 36, 244, 4.6, '#f7e2b0', 1.2) + p('M-2,108 H242 V136 H-2Z', '#e0566a', 1.2) + l('M-2,108 H242', C.cream, 1.4);
  back += p('M12,60 q8,-5 14,1 q6,8 -2,12 q-10,3 -13,-4Z M206,84 q9,-4 13,3 q0,8 -8,8 q-9,-2 -5,-11Z M78,90 q6,-3 9,2 q0,6 -6,6 q-6,-2 -3,-8Z', bricks(s, '#d9704a', { w: 5, h: 2.6 }), 0.8, '#3f7f88') + l(range(26, () => { const x = rand() * 236, y = 44 + rand() * 60; return `M${x},${y} l${2 + rand() * 4},${rand() * 3}`; }), wallD, 0.6);
  back += p('M60,38 L104,38 L64,136 L6,136Z M150,38 L178,38 L150,136 L112,136Z', '#fff3b0', 0, INK, 'opacity=".28"');
  // a window with a carved screen, colour-stained hand prints, and a calendar
  back += r(203, 45, 32, 20, C.woodL, 1.4) + p(arch(206, 47, 12, 17), jaali(s, C.woodD, '#ffe9a0', 3), 1) + p(arch(220, 47, 12, 17), jaali(s, C.woodD, '#ffe9a0', 3), 1);
  const print = (x, y, rot, col) => at(x, y, 0.8, rot, p('M-3,2 C-4,-1 -3,-2 -2.4,-3 L-3,-7 L-1.6,-7.2 L-.8,-3.6 L-.4,-8 L1,-8 L1,-3.6 L2.2,-7.2 L3.4,-6.8 L2.8,-2.4 L5,-4 L5.8,-3 Q4,0 3,3 Q0,5 -3,2Z', col, 0, INK, 'opacity=".8"'));
  back += print(26, 54, -10, C.rani) + print(36, 58, 12, C.gold) + print(84, 100, 8, C.cob) + print(203, 100, -8, C.rani) + print(214, 98, 14, C.par) + print(224, 101, -4, C.mar);
  back += r(8, 46, 13, 17, C.cream, 1) + r(8, 46, 13, 7, C.ver, 0.8) + dots(Array.from({ length: 12 }, (_, i) => [10.4 + (i % 4) * 2.8, 55.6 + Math.floor(i / 4) * 2.6]), 1.1, '#6a5a70') + p('M11,51.6 l3.4,-4 l3.4,4Z', C.gold, 0.5);
  // heaps of dry colour in brass bowls
  const heap = (x, y, k, col) => at(x, y, k, 0, p('M-9,-6 Q-4,-9 0,-17 Q4,-9 9,-6Z', col, 1.2), p('M0,-17 Q4,-9 9,-6 H2Z', dark(col, 0.3), 0, INK, 'opacity=".7"'), dots([[-3, -9], [0, -12], [2, -8], [-5, -7.4]], 0.8, lite(col, 0.5)), p('M-11,-6 H11 Q10,0 5,0 H-5 Q-10,0 -11,-6Z', '#e2ab3a', 1.4), l('M-8.6,-4.4 Q-7,-1.6 -4.4,-1.4', '#fff3b0', 1));
  back += heap(10, 134, 1, C.par) + heap(29, 134, 1.05, C.mar) + heap(218, 134, 1, C.ver) + heap(236, 134, 1, '#8a4be0') + heap(20, 137, 0.9, C.rani) + heap(227, 137, 0.95, C.gold);
  const jar = s.sym('jar', () => p('M-4,0 V-9 Q-4,-11 -2.6,-11.6 H2.6 Q4,-11 4,-9 V0Z', '#e9fbff', 0.9) + p('M-3.4,-.5 V-6.6 Q0,-8.4 3.4,-6 V-.5Z', 'currentColor') + r(-3, -14, 6, 2.6, C.woodL, 0.8, 0.6) + l('M-2.4,-9.6 V-2', '#fff', 0.9));
  const shelf = (x, y, n, from) => range(n, (i) => s.use(jar, x + 5 + i * 9.4, y, `color="${[C.rani, C.gold, C.par, C.cob, C.ver, '#8a4be0', C.mar, C.teal][(i + from) % 8]}"`)) + plank(x - 1, y, n * 9.4 + 2, 3) + p(`M${x + 3},${y + 3} v5 l4,-5Z M${x + n * 9.4 - 3},${y + 3} v5 l-4,-5Z`, C.woodD, 0.6);
  back += shelf(84, 62, 2, 0) + shelf(146, 60, 3, 3) + shelf(6, 92, 3, 2) + shelf(84, 84, 1, 6) + shelf(152, 82, 2, 1) + shelf(208, 88, 3, 5);

  // ---- wet dupattas on two ropes
  const cloth = (x, y, w, h, a, b, k) => { const fill = s.lin([[0, a], [0.45, a], [1, b]]); return s.form(`M${x},${y} h${w} C${x + w + 1},${y + h * 0.4} ${x + w - 1.6},${y + h * 0.7} ${x + w + 0.6},${y + h} q${-w / 4},2.4 ${-w / 2},0 q${-w / 4},-2 ${-w / 2},.4 C${x + 1.4},${y + h * 0.7} ${x - 1},${y + h * 0.4} ${x},${y}Z`, fill, [p(`M${x + w * 0.2},${y} q1.6,${h / 2} 0,${h + 3} h${w * 0.16} q1,${-h / 2} 0,${-h - 3}Z M${x + w * 0.66},${y} q-1.6,${h / 2} 0,${h + 3} h${w * 0.14} q-1,${-h / 2} 0,${-h - 3}Z`, '#1c0f24', 0, INK, 'opacity=".2"'), k ? dots(Array.from({ length: 12 }, (_, i) => [x + 2 + (i % 3) * w * 0.34, y + 5 + Math.floor(i / 3) * h * 0.22]), 1.5, C.cream) : l(`M${x + w * 0.5},${y} v${h}`, '#fff', 1, 'opacity=".5"')], 1.3) + l(`M${x + 0.6},${y + h - 1.4} h${w - 1.2}`, C.gold, 1, 'stroke-dasharray="1 .9"') + p(`M${x + 1},${y - 1.6} h1.6 v4 h-1.6Z M${x + w - 2.6},${y - 1.6} h1.6 v4 h-1.6Z`, C.woodL, 0.5) + drip(x + w * 0.4, y + h + 2, 3, b); };
  const S = [['#ffd34d', '#ff7a2a', 1], ['#35c06a', '#ffe27a', 0], ['#e5408b', '#8a4be0', 1], ['#2a7de0', '#7fe0f0', 0], ['#ff5a3c', '#ffc23a', 1], ['#9a4be0', '#ff8fc0', 0]];
  let lines = l('M-4,5 Q120,15 244,3', INK, 1.4) + S.map(([a, b, k], i) => cloth([33, 52, 72, 154, 174, 194][i], [6.6, 7.6, 8.4, 8, 7, 6][i], 15.4, [24, 21, 26, 27, 22, 26][i], a, b, k)).join('');
  lines += at(20, 6, 1, 0, p('M-6,0 h12 l-1,5 h-2 l.6,12 h-9 l.6,-12 h-2Z', '#ff9cc8', 1.1), l('M-3,0 q3,5 6,0', INK, 0.9)) + at(218, 5, 1, 0, p('M-3,0 h6 v10 l5,4 q1,4 -3,4 l-8,-5Z', C.gold, 1.1), l('M-3,3 h6 M-3,6 h6', C.ver, 1.2)); // a vest and one sock
  // pigeon that sat too close
  lines += at(134, 9.8, 0.66, 0, l('M-1,-2 V1 M1.6,-2 V1', C.ver, 0.9), p('M-11,-2 L-5,-7 C-3,-11 3,-11 5,-13 C7,-16 11,-15 10.6,-11.6 C10.4,-6 6,-1.4 0,-1.6Z', '#aab4cc', 1.2), p('M-11,-2 L-5,-7 C-3,-9 0,-10 2,-10 C4,-6 2,-2 0,-1.6Z', C.rani, 0.7), c(8.4, -12.6, 0.8, INK), p('M10.6,-12.4 l3,.8 l-3,.8Z', C.mar, 0.5));

  // ---- people
  const buti = s.pat(6, 6, r(0, 0, 6, 6, '#2aa562') + dots([[1.5, 1.5], [4.5, 4.5]], 1.4, C.gold) + dots([[4.5, 1.5]], 0.8, C.cream));
  const daughter = (o, arm) => figure(s, { x: 189, y: 60, s: 0.84, dir: -1, light: 1, fem: true, top: '#2aa562', fill: buti, bottom: '#2f4f9a', skin: SKIN.wheat, w: 2.6, collar: '', neck: l('M-7,17 Q0,25 7,17', C.gold, 1.4), front: p('M-17,24 C-10,36 6,38 17,26 L18,32 C8,46 -10,44 -19,32Z', C.gold, 1.6) + l('M-17,28 C-10,40 7,42 18,29', C.ver, 1, 'stroke-dasharray=".1 1.8"') + p('M-19,30 L-14,34 L-17,66 L-25,64Z', C.gold, 1.4), far: { at: [[20, 40], [29, 26]], hand: 'grip', turn: -70 }, near: arm,
    face: { hairC: '#2a1712', hair: 'fringe', under: p('M-8,-6 C-16,-2 -17,10 -15,22 L-10,23 C-10,14 -8,8 -5,4Z', '#2a1712', 1.6) + l('M-15,4 l6,2 M-15.6,10 l6,1 M-15,16 l5,1', lite('#2a1712', 0.3), 0.8) + p('M-15.6,21 h6 v4 h-6Z', C.ver, 1), face: glasses(C.ver), mouth: 'smile', eyes: 'open', gaze: [1, 0.3], ...o } });
  const swatch = (x, y, rot, a) => at(x, y, 1, rot, p('M-5,-14 h10 v13 l-1.6,-1.4 l-1.7,1.4 l-1.7,-1.4 l-1.7,1.4 l-1.7,-1.4 L-5,-1Z', a, 1.3), p('M1,-14 h4 v12 h-3Z', dark(a, 0.25)));
  const father = (t, tD, o, bill) => figure(s, { x: 60, y: 55, s: 0.96, dir: 1, light: 1, top: t, shade: tD, bottom: lite(t, 0.1), collar: t, skin: o.pink ? PINK : SKIN.wheat, w: 2.8, vest: undefined,
    inside: o.pink ? p('M-26,30 q10,8 20,0 q12,8 24,-2 v9 q-12,9 -22,2 q-12,7 -24,0Z M-28,54 q12,8 24,0 q12,7 26,0 v9 q-12,8 -24,1 q-12,8 -28,0Z', C.gold, 0, INK, 'opacity=".85"') + p('M-26,43 q10,7 20,0 q12,7 24,-2 v5 q-12,7 -22,2 q-12,6 -24,0Z', '#8a4be0', 0, INK, 'opacity=".8"') : l('M0,24 V52', tD, 1) + dots([[0, 30], [0, 37], [0, 44]], 1.4, '#c9a878') + p('M7,34 h9 v10 h-9Z', '#fff', 0.8) + l('M9,34 v-4 M11.6,34 v-4.4', C.cob, 1.4) + dots(Array.from({ length: 27 }, (_, i) => [-22 + (i % 9) * 5.4, 58 + Math.floor(i / 9) * 5 + ((i % 9) % 2) * 2.4]), 1.5, '#d3dbe8') + l('M-24,71 q3,-4 6,0 t6,0 t6,0 t6,0 t6,0 t6,0 t6,0 t6,0', '#b9c5d8', 1),
    far: { at: [[22, 42], [21, 26]], hand: 'grip', turn: -80, hold: r(-1, -5, 12, 7, '#20202e', 1, 1) + r(0.4, -3.6, 9, 4.4, bill, 0) }, near: { at: [[-24, 44], [-8, 50]], hand: 'grip' },
    face: { hairC: o.pink ? '#c22f78' : '#4a4048', mo: 'thick', face: glasses(), mouth: 'flat', eyes: 'half', gaze: [0.9, 0.8], ...o } });

  // ---- the big copper pot on its stove
  const [cx, cy] = [122, 95];
  const steam = l('M96,84 q-6,-7 0,-13 q5,-5 0,-11 M152,86 q6,-7 0,-13 q-5,-5 1,-11', '#fff', 2.4, 'opacity=".6"');
  const pot = p('M90,118 h64 l5,18 h-74Z', s.pat(9, 6, r(0, 0, 9, 6, '#7a3324') + p('M.4,.4 h8 v2.2 h-8Z M-4,3.4 h8 v2.2 h-8Z M5,3.4 h8 v2.2 h-8Z', '#d0633c')), 2.4) + p('M108,136 V127 Q122,116 136,127 V136Z', '#2a1018', 1.8) + p('M111,136 q-1,-7 4,-9 q-1,4 2,5 q1,-7 6,-9 q-1,6 3,7 q1,-2 1,-4 q5,4 4,10Z', C.mar, 1) + p('M116,136 q0,-4 3,-5 q0,2 2,3 q1,-4 3,-5 q0,4 2,7Z', '#fff1a0') +
    s.form(`M${cx - 38},${cy} C${cx - 40},${cy + 22} ${cx - 24},${cy + 28} ${cx},${cy + 28} C${cx + 24},${cy + 28} ${cx + 40},${cy + 22} ${cx + 38},${cy}Z`, '#d9783a', [p(`M${cx - 42},${cy} C${cx - 40},${cy + 24} ${cx - 10},${cy + 30} ${cx - 4},${cy + 30} H${cx - 44}Z`, '#8f3f22', 0, INK, 'opacity=".7"'), l(`M${cx + 30},${cy + 6} C${cx + 30},${cy + 16} ${cx + 22},${cy + 22} ${cx + 12},${cy + 24}`, '#ffd9a0', 2.6), l(`M${cx - 34},${cy + 13} Q${cx},${cy + 27} ${cx + 34},${cy + 13}`, '#8f3f22', 1), dots(Array.from({ length: 22 }, (_, i) => [cx - 30 + (i % 11) * 6, cy + 13 + (i > 10 ? 5 : 0) + Math.sin((i % 11) / 3.2) * 3]), 1, '#f7a85a')], 3.6) +
    e(cx, cy, 39, 10, '#e98a4a', 3.2) + e(cx, cy + 0.6, 34.6, 7.6, '#a3205d', 1.4) + e(cx, cy + 1.6, 33, 6.2, PINK[0]) + l(`M${cx - 26},${cy + 2} q6,-3 12,0 M${cx + 8},${cy + 4} q7,-3 14,-1 M${cx - 8},${cy + 5.6} q5,-2 10,0`, PINK[2], 1.2) + [[-20, 0, 2.6], [22, 0, 2], [16, 4, 1.4], [-12, 4, 1.6], [28, 2, 1.2]].map(([x, y, q]) => c(cx + x, cy + y, q, PINK[2], 0.7) + c(cx + x - q * 0.3, cy + y - q * 0.4, q * 0.3, '#fff')).join('') +
    p(`M${cx - 39},${cy + 4} q-8,2 -7,8 q1,5 8,4 M${cx + 39},${cy + 4} q8,2 7,8 q-1,5 -8,4`, 'none', 3.6) + l(`M${cx - 39},${cy + 4} q-8,2 -7,8 q1,5 8,4 M${cx + 39},${cy + 4} q8,2 7,8 q-1,5 -8,4`, '#e98a4a', 1.4);
  const wet = s.lin([[0, C.gold], [0.35, '#ff8a4a'], [0.8, PINK[0]]]);
  const lifted = (x = 0, y = 0) => at(x, y, 1, 0, s.form('M99,65 C108,68 134,66 147,62 C149,74 144,82 146,97 C138,102 130,99 122,101 C114,103 106,101 100,98 C102,86 96,78 99,65Z', wet, [p('M104,64 C107,78 102,88 106,104 L111,104 C108,88 112,76 109,64Z M121,64 C125,78 119,90 122,104 L129,104 C125,90 130,78 127,64Z M138,62 C141,76 136,88 139,102 L143,102 C141,88 145,76 142,62Z', '#7a1230', 0, INK, 'opacity=".3"'), l('M101,70 C104,82 99,90 102,98 M116,68 C119,80 113,92 116,102 M133,66 C136,78 131,90 134,100', '#fff', 1.1, 'opacity=".6"'), dots([[104, 74], [113, 78], [124, 74], [134, 72], [142, 78], [108, 88], [119, 88], [130, 86], [140, 90]], 1.7, C.cream)], 2.6));
  const stick = l('M86,69 L160,60', INK, 5) + l('M86,69 L160,60', C.woodL, 2.8) + l('M88,68.2 L158,59.6', '#f0b070', 0.8);
  const arm = (a, b, turn) => ({ at: [a, b], hand: 'grip', turn, short: 0.12, skin: PINK, w: 10, cuff: C.cobD, size: 1.1 });
  const dyer = (o) => figure(s, { x: 123, y: 42, s: 0.98, dir: 1, light: 1, skin: SKIN.brown, top: C.cob, shade: C.cobD, legs: false, hem: 60, w: 2.8, far: arm([28, 44], [27, 22], -80), near: arm([-28, 44], [-26, 26], -80),
    inside: dots([[-12, 34], [6, 40], [-4, 50], [12, 30], [-14, 48]], 3, PINK[0]) + dots([[-8, 42], [10, 52], [14, 40]], 2.4, C.gold), front: p('M-12,17 Q-14,34 -9,40 L-4,38 Q-8,28 -5,19Z M12,17 Q14,34 10,42 L5,40 Q8,28 5,19Z', C.mar, 1.4) + l('M-10,37 l5,-1 M9,39 l-4,-1', C.ver, 1),
    face: { mo: 'curl', hairC: '#20120f', stubble: true, mouth: 'grin', eyes: 'open', gaze: [0.6, 0.6], hair: (h) => p('M-9.4,3 C-11,-1 -10.6,-5 -9,-7 L-6.4,-8 C-7.2,-4 -7,-1 -7,1 C-7.4,2.4 -8.4,3 -9.4,3Z', h, 0.8) + p('M-10.6,-4.6 C-12,-14 -7,-18.6 1,-18.6 C9,-18.6 12.4,-13 10.8,-5.4 Q0,-11 -10.6,-4.6Z', C.ver, 1.5) + p('M-10,-6 q-6,0 -8,5 l3,1 q-2,3 -1,6 q5,-3 6.4,-10Z', C.ver, 1.2) + l('M-10.4,-6.4 Q0,-12.6 10.8,-7', C.gold, 1.2, 'stroke-dasharray=".1 2"') + dots([[-5, -13], [0, -15], [6, -13]], 1.7, C.cream), face: dots([[-4, 4]], 2.6, PINK[0]) + dots([[7, -7]], 1.8, C.gold), ...o } });

  // ---- floor: puddles, small pot of green, hen with a new tail, white cat
  let floor = r(-2, 132, 244, 50, s.lin([[0, '#e8b98a'], [1, '#c98a5a']])) + l('M-2,132 H242', INK, 2) + l('M20,136 L-6,180 M70,136 L56,180 M122,136 V180 M174,136 L188,180 M222,136 L246,180 M-2,146 H242 M-2,162 H242', '#a5663a', 0.8) + e(96, 143, 26, 4.6, PINK[0], 1) + e(92, 142.4, 12, 1.4, PINK[2]) + e(166, 150, 18, 3.6, C.par, 0.9) + e(150, 140, 10, 2, C.gold, 0.8) + e(40, 158, 16, 3.4, C.cob, 0.9);
  const bucket = s.form('M160,114 h24 l-3,19 h-18Z', '#cfd8e6', [p('M160,112 h8 l1,22 h-9Z', '#8a98b4'), l('M180,116 l-2,16', '#fff', 1.6)], 2.2) + e(172, 114, 12, 3, C.parD, 1.8) + e(172, 114.4, 9.6, 1.8, C.par) + l('M160,114 Q172,98 184,114', INK, 1.8) + l('M165,117 v5 M168.6,117 v8 M176,117 v4', C.par, 2.2);
  const hen = at(149, 131, 0.9, 0, l('M-1,-4 v4 M3,-4 v4', C.mar, 1.2), range(5, (i) => p(`M-6,-8 q${-9 + i * 1.6},${-3 - i * 2.4} ${-6 + i * 2},${-9 - i * 1.6} q4,4 ${4},${10 + i}Z`, [C.ver, C.mar, C.gold, C.par, C.cob][i], 0.8)), p('M-8,-9 C-6,-2 6,-2 9,-9 C10,-13 12,-15 11,-18 C9,-21 5,-20 5,-16 C3,-11 -4,-11 -8,-9Z', '#fff8e6', 1.4), p('M5.4,-19.4 q0,-3 2,-2 q1,-2.4 2.4,-.4 q2,0 1,3Z', C.ver, 0.7), p('M11.4,-17.6 l3.2,1 l-3.4,1Z', C.mar, 0.6), c(8.8, -17.4, 0.8, INK), p('M-3,-9 q4,4 8,0 q-2,6 -5,5 q-3,-1 -3,-5Z', '#e8d8b8', 0.7));
  const cat = (a, b, k) => at(90, 130, 0.95, 0, p('M-7,1 C-11,-8 -6,-14 -2,-14 C-5,-18 -4,-23 -3.4,-25 L0,-22 H4 L7.6,-25 C8.4,-22 8.6,-18 5.6,-14 C9,-10 9,-4 8,1Z', a, 1.7), p('M-6,0 C-9,-7 -5,-12 -2,-13 C-4,-8 -3,-3 -2,.4Z', b, 0, INK, 'opacity=".6"'), l('M-7,0 q-8,1 -8,-6 q0,-4 3,-4', INK, 4.4), l('M-7,0 q-8,1 -8,-6 q0,-4 3,-4', a, 2.2), p('M4,1 q-1,-4 2,-4 q3,0 2,4Z', PINK[0], 0.9), k === 'wide' ? dots([[0, -18], [4.6, -18]], 3.6, '#fff', 0.6) + dots([[0.2, -18], [4.6, -18]], 1.6, INK) : dots([[0, -18], [4.4, -18]], 1.7, INK) + dots([[0.3, -18.4], [4.7, -18.4]], 0.5, '#fff'), p('M1.4,-16 h1.8 l-.9,1.2Z', '#d8505a'), l('M2.3,-14.8 q-.8,1 -1.8,.4 M2.3,-14.8 q.8,1 1.8,.4 M-2,-15.6 l-4,-.8 M-2,-14.6 l-3.6,.6 M6.6,-15.6 l3.6,-.8 M6.6,-14.6 l3.4,.6', INK, 0.5));

  const swatches = { at: [[-20, 43], [9, 34]], hand: 'grip', turn: -30, cuff: C.gold };
  const cards = swatch(163, 80, -8, PINK[0]) + swatch(178.6, 86, 12, mix(PINK[0], C.ver, 0.4));
  const white = father('#fdfaf0', '#a9b6c9', {}, '#8fe0ff');
  if (!joke) return s.out([sky, back, lines, steam, dyer({}), stick, lifted(), pot, floor, bucket, hen, daughter({}, swatches), cards, white, cat('#fffaf0', '#b7bdd0')]);

  // ---- the joke: one flick of the wrist and father is matching too
  const star = (x, y, k, col) => at(x, y, k, 0, p('M0,-30 L7,-13 L22,-22 L15,-6 L32,-2 L16,6 L24,22 L7,14 L2,32 L-5,14 L-22,23 L-14,6 L-32,2 L-14,-6 L-23,-22 L-6,-13Z', col, 2));
  const say = bubble(180, 47, 48, 28, 1, swatch(-14, 9, 0, PINK[0]), l('M-6,-2 h5 M-6,2 h5', INK, 1.8), at(7, 1, 0.8, 0, p('M-6,-9 L-2,-10 Q0,-7 2,-10 L6,-9 L11,-4 L7,-1 L6,-3 V11 H-6 V-3 L-7,-1 L-11,-4Z', PINK[0], 1.6)), l('M15,1 l3,4 l5,-9', INK, 5), l('M15,1 l3,4 l5,-9', C.par, 3));
  return s.out([sky, back, lines, steam, until(0.95, dyer({})), later(0.95, dyer({ eyes: 'wide', mouth: 'o', mo: 'curl', gaze: [-0.6, 0.6], brow: 2 })), act('flick', stick), pot, floor, bucket, hen, until(1.5, daughter({}, swatches)), later(1.5, daughter({ eyes: 'happy', mouth: 'grin' }, swatches)), cards,
    until(0.95, white), later(0.95, act('shake', father(PINK[0], PINK[1], { pink: true, eyes: 'wide', mouth: 'flat', gaze: [0.4, 0.2], brow: 2 }, PINK[2]))), until(1, cat('#fffaf0', '#b7bdd0')), later(1, cat(PINK[2], PINK[1], 'wide')),
    until(1.05, act('fling', lifted())), act('splash', star(62, 66, 1.35, PINK[0]), star(62, 66, 0.8, PINK[2])), later(1.2, drip(48, 118, 8, PINK[0]), drip(70, 122, 6, C.gold), drip(80, 112, 9, PINK[0]), e(60, 150, 30, 5, PINK[0], 1)), pop(1.9, 180, 47, say)], `${MOVES}
    .fling{transform-origin:122px 64px;animation:fling .65s .35s ease-in both}
    @keyframes fling{0%{transform:none}35%{transform:translate(14px,-14px) rotate(18deg)}100%{transform:translate(-62px,4px) rotate(-84deg) scale(1.1)}}
    .flick{transform-origin:150px 60px;animation:flick .7s .35s ease-out both}@keyframes flick{30%{transform:rotate(10deg)}70%{transform:rotate(-14deg)}}
    .splash{transform-origin:62px 66px;animation:splash .5s .85s ease-out both}@keyframes splash{0%{transform:scale(.1);opacity:0}10%{opacity:1}50%{transform:scale(1);opacity:1}100%{transform:scale(1.35);opacity:0}}
    .shake{animation:shake .12s 1s 4 both}@keyframes shake{50%{transform:translateX(-2.4px)}}`);
}
