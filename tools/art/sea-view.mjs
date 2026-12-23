// Paints Sea View in Karachi and its joke: node tools/art/sea-view.mjs
import { C, HAIR, INK, MOVES, SKIN, Sheet, act, at, bird, bubble, c, dark, dots, e, face, flower, g, hand, head, kite, l, later, limb, lite, note, p, person, pop, r, range, rng, save, until } from './kit-a.mjs';

// ---------- Sea View: a dressed-up camel on the beach, sunset ----------
function seaView(s, joke) {
  const rand = rng(4);
  // ---- sky with a painted sunburst
  let sky = r(0, 0, 240, 74, s.lin([[0, '#2f3fb0'], [0.3, '#8a4bb8'], [0.58, '#f0628a'], [0.82, '#ff9a55'], [1, '#ffd36b']]));
  const [sx, sy] = [193, 58];
  let rays = '';
  for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2 + 0.07, b = a + 0.14; rays += `M${sx},${sy} L${sx + Math.cos(a) * 240},${sy + Math.sin(a) * 240} L${sx + Math.cos(b) * 240},${sy + Math.sin(b) * 240}Z`; }
  sky += p(rays, '#ffd98a', 0, INK, 'opacity=".22"') + c(sx, sy, 42, s.glow('#ffb347')) + c(sx, sy, 20, '#ffe27a', 1.6, '#ff8a3c') + c(sx, sy, 15.6, '#fff1a8') + l(range(16, (i) => `M${sx + Math.cos(i / 2.546) * 16.6},${sy + Math.sin(i / 2.546) * 16.6} L${sx + Math.cos(i / 2.546) * 18.6},${sy + Math.sin(i / 2.546) * 18.6}`), '#ff8a3c', 1);
  // clouds drawn like the scrolls on a truck
  const cloud = s.sym('cloud', () => p('M0,0 C-7,0 -8,-8 -1,-8.6 C-1,-15 9,-17 12,-11 C17,-17 27,-14 26,-7 C33,-8 35,0 28,.4Z', 'inherit', 0.8, '#7a2f63') + l('M2,-3 C-1,-6 4,-9 6,-5.6 M13,-3 C9,-8 16,-12 18,-7 M23,-2.4 C20,-6 26,-7.6 27,-4', '#ff8fa0', 1.2) + l('M3,-11 Q6,-13.6 9.6,-12 M15,-11.6 Q19,-14 23,-11.4', '#fff', 0.9));
  sky += s.put(cloud, 28, 23, 0.85, 0, 'fill="#ffc9b8"') + s.put(cloud, 163, 21, 1.1, 0, 'fill="#ffb7a0"') + s.put(cloud, 206, 33, 0.7, 0, 'fill="#ffd9a8"') + s.put(cloud, 70, 60, 0.6, 0, 'fill="#ffd0a0"');
  sky += bird(170, 34, 0.8, '#4a2350') + bird(178, 39, 0.6, '#4a2350') + bird(76, 12, 0.7, '#ffe9d0') + bird(84, 17, 0.5, '#ffe9d0') + kite(91, 36, 0.72, C.gold, C.ver, 20) + kite(214, 13, 0.5, C.par, C.cream, -24);
  // flats of Clifton in the haze
  const flat = (x, y, w, col) => r(x, y, w, 74 - y, col, 0.6, 0, '#7a3f7a') + p(`M${x + w * 0.62},${y} h${w * 0.38} v${74 - y} h${-w * 0.38}Z`, '#6b3a86', 0, INK, 'opacity=".4"') + dots(Array.from({ length: Math.floor((70 - y) / 3) * 3 }, (_, i) => [x + w * 0.2 + (i % 3) * w * 0.28, y + 3 + Math.floor(i / 3) * 3]).filter(() => rand() > 0.35), 1.1, '#ffe59a');
  sky += flat(0, 44, 9, '#c86a9a') + flat(10, 52, 10, '#d87c94') + flat(21, 38, 8, '#b85f9c') + flat(30, 50, 11, '#d87c94') + flat(214, 50, 9, '#e58a7a') + flat(224, 42, 10, '#d87c84') + l('M25,38 v-6 M4,44 v-4', '#7a3f7a', 0.7);

  // ---- sea
  const scale = s.pat(9, 5, l('M0,4.6 Q2.2,1 4.5,4.6 Q6.7,1 9,4.6 M-2.2,2 Q0,-1.4 2.3,2 Q4.5,-1.4 6.8,2 Q9,-1.4 11.2,2', '#8fe0ea', 0.5));
  let sea = r(0, 70, 240, 44, s.lin([[0, '#2546b8'], [0.45, '#1f74d0'], [1, '#22b3bf']])) + r(0, 80, 240, 30, scale, 0, 0, INK, 'opacity=".7"') + l('M0,70 H240', '#ffe59a', 1);
  const swell = (y, a, col, off) => p(`M-6,${y + 4} ` + range(11, (i) => `q6,${-a - (i % 3)} 12,${-a * 0.2} q6,${a * 0.8} 12,${a * 0.2 + (i % 3) * 0} `) + `V${y + 7} H-6Z`, col, 0, INK, off);
  sea += swell(74, 3, '#3f7fe8', 'opacity=".8"') + swell(80, 4, '#2f8fd8', 'opacity=".85"') + r(0, 84, 240, 24, scale, 0, 0, INK, 'opacity=".6"') + swell(91, 4, '#35bcc8', 'opacity=".8"') + l(range(24, () => { const x = rand() * 236, y = 93 + rand() * 7; return `M${x},${y} q2,-1.4 4,0 t4,0`; }), '#a8f0ee', 0.7);
  sea += l(range(20, (i) => { const y = 71.6 + i * 1.6, w = 2 + rand() * (4 + i * 0.5); return `M${sx - w + (rand() - 0.5) * (6 + i * 1.4)},${y} h${w * 1.6}`; }), '#ffe27a', 1.2);
  sea += l('M4,88 q5,-2 10,0 M22,93 q6,-2 11,0 M60,92 q5,-2 9,0 M182,90 q5,-2 10,0 M206,94 q6,-2 12,0 M226,86 q5,-2 9,0 M14,80 q4,-1.6 8,0 M222,78 q4,-1.6 8,0', '#d8fbff', 1);
  const boat = at(210, 84, 0.9, 0, l('M0,-2 V-26', INK, 1.6) + p('M1,-25 Q15,-16 14,-4 L1,-4Z', C.cream, 1) + p('M1,-17 Q9,-14 12.6,-11 L13.6,-7.6 L1,-9.6Z', C.ver) + l('M-1,-24 L-13,-3', INK, 0.5) + range(5, (i) => p(`M${-1.6 - i * 2.4},${-22.6 + i * 4.2} l-1,4.4 l-3,-1Z`, [C.par, C.gold, C.rani, C.cream, C.cob][i], 0.3)) + s.form('M-20,-6 Q-14,-3 0,-3 Q14,-3 22,-9 Q20,5 10,6 H-10 Q-18,4 -20,-6Z', C.par, [p('M-24,-3 Q0,3 24,-6 V-2 Q0,6 -24,1Z', C.gold), l('M-20,1 Q0,6 20,0', C.ver, 1.6, 'stroke-dasharray="1.6 1.6"'), p('M-20,3 H20 V8 H-20Z', C.cobD)], 1.5) + p('M15,-4 q2,-2 4,0 q-2,2 -4,0Z', '#fff', 0.5) + c(17.2, -4, 0.7, INK));

  // ---- beach: wet sand, foam and ripples
  let sand = r(0, 106, 240, 76, s.lin([[0, '#e88a86'], [0.12, '#f3ad72'], [0.4, '#f7c077'], [1, '#e79a4c']])) + p('M0,104 H240 V112 Q200,117 160,112 Q120,108 84,113 Q40,118 0,112Z', '#b06aa8', 0, INK, 'opacity=".55"');
  const foam = (y, k, col, w) => `M-4,${y} ` + range(14, (i) => `q${4 + (i % 3)},${k + (i % 2) * 1.4} ${9 + (i % 4) * 0.5},${(i % 2 ? -1 : 1) * 1.1} q4,${k} 9,0 `) + `V${y - 7} H-4Z`;
  sand += p(foam(108, 4), '#1d8fb0', 0, INK, 'opacity=".6"') + p(foam(105.6, 4), '#fffaf0', 0.8) + p(foam(103, 3), '#8fe0ea') + p(foam(100.4, 3), '#fffaf0') + p(foam(98.6, 2.6), '#35bcc8') + dots(Array.from({ length: 26 }, () => [rand() * 240, 107 + rand() * 5]), 1.2, '#fff') + dots(Array.from({ length: 16 }, () => [rand() * 240, 98 + rand() * 6]), 0.9, '#d8fbff');
  sand += l(range(16, (i) => `M${rand() * 230},${117 + i * 3.6} q5,-2 10,0 t10,0`), '#c97a3c', 0.8) + l(range(12, (i) => `M${rand() * 230},${118.6 + i * 4.6} q4,-1.6 8,0`), '#ffe2a8', 0.8) + dots(Array.from({ length: 40 }, () => [rand() * 240, 116 + rand() * 60]), 0.9, '#b5662c');
  sand += p(range(7, (i) => `M${92 + i * 21},${146 + (i % 2) * 9} q-3,-5 0,-6 q1.6,1 2,3 q1,-2 3,-2.6 q2,3 -1.6,6 q-1.6,1 -3.4,-.4Z`), '#c97a3c');
  const shell = (x, y, k, col) => at(x, y, k, 0, p('M0,3 C-5,1 -5,-4 0,-4.4 C5,-4 5,1 0,3Z', col, 0.8), l('M0,2.6 V-4 M-.6,2.4 L-3,-2.6 M.6,2.4 L3,-2.6', '#b0563f', 0.5));
  sand += shell(74, 127, 0.8, '#ffd9c4') + shell(182, 128.5, 0.7, '#ffe9b8') + at(168, 135, 0.8, 0, p(range(5, (i) => { const a = i * 1.2566 - 1.57; return `${i ? 'L' : 'M'}${Math.cos(a) * 6},${Math.sin(a) * 6} L${Math.cos(a + 0.628) * 2.4},${Math.sin(a + 0.628) * 2.4} `; }) + 'Z', '#ff7a4a', 0.9), dots([[0, 0], [0, -3], [2.6, -1]], 0.9, '#ffd9a0'));

  // ---- people in the waves
  const far = person({ x: 112, y: 111, s: 0.36, top: C.rani, bottom: C.cream, fem: true, front: [8, -30, 9, -38], back: [-8, -26, -10, -20], head: { hair: 'dupatta', hat: C.gold, mood: 'open' } }) + person({ x: 144, y: 111.6, s: 0.36, dir: -1, top: C.par, walk: 3, front: [8, -22, 12, -24], head: { hairC: '#2a1712', mood: 'open' } }) + l('M107,111.6 h10 M139,112 h10 M149,109 l2,-3 M150,111 l3,-1.6', '#fff', 1.1);

  // ---- the corn seller on the right, looking for a missing cob
  let bhutta = person({ x: 203, y: 124, s: 0.98, dir: -1, skin: SKIN.brown, top: '#f2e2c0', vest: C.verD, front: [9, -23, 12, -27], back: [-8, -22, -4, -15], head: { hair: 'pagri', hat: C.par, mo: true, mood: 'o' }, hold: l('M0,1 L3,-6', C.woodD, 1.4) + p('M0,-5 q-3,-7 3,-8.6 q7,1 5,7.6 q-4,3 -8,1Z', C.gold, 0.9) + l('M2,-5.4 L3,-12 M4,-5.4 L6.4,-11 M6,-6 L8,-9.4', C.marD, 0.5) });
  const cob = s.sym('cob', () => p('M-6,0 q-4,-2.6 -7,-.4 q3,2.6 7,1.4Z', '#6fbf4a', 0.6) + p('M-6,-2 Q2,-3.6 7,0 Q2,3.4 -6,2Z', '#ffd34d', 0.7) + l('M-4,-1 h8 M-4,1 h8', '#d98a1a', 0.5, 'stroke-dasharray=".8 .8"') + dots([[-1, -1], [2, 0.6]], 1, '#6b3a16'));
  bhutta += c(200, 107, 13, s.glow('#ff7a2a')) + p('M182,107 h36 l-3,9 h-30Z', '#4a3a44', 1.4) + dots([[187, 107], [191, 106], [195, 107], [199, 106], [203, 107], [207, 106], [212, 107]], 3.2, '#ff5a2a', 0.5) + dots([[190.6, 105.6], [198.6, 105.6], [206.6, 105.6]], 1.4, '#ffe27a') + s.put(cob, 192, 104.6, 0.8, 8) + s.put(cob, 207, 104.4, 0.8, -6) +
    s.form('M180,116 h40 v12 h-40Z', C.cob, [range(4, (i) => p(`M${182 + i * 10},122 l4,-5 l4,5 l-4,5Z`, i % 2 ? C.gold : C.rani, 0.5) + c(186 + i * 10, 122, 1.1, C.cream)), r(180, 116, 40, 1.6, C.gold), r(180, 126.6, 40, 1.6, C.gold)], 1.6) + c(188, 130, 5, C.cream, 1.6) + l('M188,125 v10 M183,130 h10 M184.6,126.6 l7,7 M191.6,126.6 l-7,7', C.ver, 0.7) + c(212, 130, 5, C.cream, 1.6) + l('M212,125 v10 M207,130 h10 M208.6,126.6 l7,7 M215.6,126.6 l-7,7', C.ver, 0.7) +
    l('M186,102 q-3,-4 0,-7 q3,-3 1,-6 M215,102 q-2,-4 1,-7 q2,-3 0,-6', '#fff3da', 1.3, 'opacity=".7"');

  // ---- camel
  const [fur, furD, furL] = ['#dd9a4a', '#a35f28', '#ffcf86'];
  const shadow = e(130, 131, 62, 5, '#7a2f5a', 0, INK, 0, 'opacity=".45"');
  const legFar = s.form('M82,82 C82,94 77,100 74,105 C72,108 73,111 75,113 L80,124 C78,125 77,127 78,129 L89,128 C90,126 88,124 86,123 L82,111 C84,107 88,102 96,94Z M158,86 C164,98 170,102 173,107 C175,110 175,112 174,114 L177,125 C175,126 174,128 174,130 L186,130 C186,127 185,126 183,125 L180.6,113 C182,110 181.4,107 179.6,104 C176.6,96 177,90 176,80Z', furD, [p('M86,84 L78,112 L84,126 L74,128 L68,100Z', '#7d431c', 0, INK, 'opacity=".5"')], 2.6);
  const legs = s.form('M88,82 C88,96 93,102 94.4,107.4 C93,110 94,113 95.4,115 L95,126.6 C92.6,127.6 91,129.4 91,131.6 L105,131.6 C105.4,129.4 104,127.6 102.4,126.6 L103,115 C105,112 105,110 104.2,107 C106,100 109,94 110,84Z M146,84 C148,97 155,102 157.4,108 C159,111 158.4,113 157.4,115 L154,126.6 C151.4,127.4 149.6,129.4 149.6,131.6 L163.6,131.6 C163.8,129.4 162.6,127.6 161.4,126.6 L165,115 C167.4,112 168,109 167.2,106 C170,98 177,92 177,80Z', fur, [p('M86,84 L94,104 L96,130 L90,132 L80,90Z M146,86 L156,106 L156,118 L152,132 L146,132 L140,90Z', furD, 0, INK, 'opacity=".8"'), l('M104,96 L101,106 M100.6,116 v9 M172,90 L164,105 M162,117 l-2.4,9', furL, 1.6), l('M94,108.6 q5,2.6 10,-.4 M94.6,113.6 q4,2 8.6,.2 M157.6,109.4 q5,2.4 9.6,-1 M157.6,114 q4,1.6 7.6,.4', furD, 1), l('M98,127.6 v4 M157,127.6 v4', furD, 1)], 3.4);
  const anklet = (x, y, w) => l(`M${x},${y} q${w / 2},2 ${w},0`, INK, 4) + l(`M${x},${y} q${w / 2},2 ${w},0`, C.ver, 2.6) + dots([[x + 0.8, y + 2], [x + w / 2, y + 2.8], [x + w - 0.8, y + 2]], 2.2, C.gold, 0.6);
  const tail = l('M175,68 C184,74 183,86 181,94', INK, 5) + l('M175,68 C184,74 183,86 181,94', fur, 2.6) + p('M179,92 q-4,8 -1,15 q3,-2 4,1 q4,-8 2,-16Z', '#6b3a1c', 1.2) + p('M178,91 h7 v3.4 h-7Z', C.rani, 0.9);
  const BODY = 'M41.6,42.4 C40.6,37 45,33.6 50,32 C54,27.4 60,24.6 66,25.4 C71.6,26.2 74,30.6 74,36 C75,47 79,56 88,57.4 C98,58 104,54 110,46 C116,35 134,34 142,46 C148,56 160,55 168,61 C177,67 179,78 175,88 C172.6,95 168,97 161,96 C150,92.6 130,94 116,98 C104,101 93,98.6 87,90.6 C75,84 65.4,70 62.6,55 C62,49.6 59.6,47.6 55.6,48.4 C49.6,50.6 42.6,48.6 41.6,42.4Z';
  const camel = s.form(BODY, fur, [
    p('M40,44 C48,50 60,44 64,54 C68,70 78,82 92,86 C110,92 150,82 180,84 L176,104 L80,104 L54,66Z', furD, 0, INK, 'opacity=".7"'),
    p('M62,54 C66,72 76,84 90,92 L84,96 L58,66Z', '#6b3a1c', 0, INK, 'opacity=".55"'),
    l('M54,30.6 C60,27.4 68,27.6 71,32 C72.6,44 76,58 88,60.4 C98,61 106,56 112,48 M146,53 C152,58 162,58 168,64 C173,69 174.6,75 174,80', furL, 2.4),
    l('M84,66 l2,3 M80,60 l1,3 M91,70 l2,3 M96,66 l2.4,2.4 M160,86 l1,3 M167,87 l0,2.6 M78,70 l1.4,3 M73,60 l1,3', furD, 1),
    l('M80,68 l3,-3 l3,4 l3,-3.4 l3,4 l3,-3.4 l3,4 M84,74 l3,-3 l3,3.6 l3,-3.4 l3,3.6 l3,-3.6 l2,2', '#7d431c', 1.1),
    c(166, 74, 6.4, 'none', 1.1, '#7d431c') + c(166, 74, 2, '#7d431c') + p(range(8, (i) => { const a = i * 0.785, o = (k, n) => `${166 + Math.cos(a + k) * n},${74 + Math.sin(a + k) * n}`; return `M${o(0, 2.6)} Q${o(0.4, 4.6)} ${o(0, 6)} Q${o(-0.4, 4.6)} ${o(0, 2.6)}Z`; }), '#7d431c') + dots(Array.from({ length: 12 }, (_, i) => [166 + Math.cos(i * 0.5236) * 8.6, 74 + Math.sin(i * 0.5236) * 8.6]), 1.2, '#7d431c'),
  ], 4) + l('M63,58 l-3,3 M65,64 l-3.4,2.4 M68,70 l-3.4,2 M72,76 l-3.4,2 M77,82 l-3,2.4', INK, 1.2);
  // head: sleepy eye, long lashes, and a stolen corn cob
  const hd = p('M66,27 C65,22 68,18.6 71.6,19 C73.6,22 72.6,26.6 70,29.4Z', fur, 2) + p('M68,25.6 C67.6,23 69,21 70.8,21 C71.4,23 70.8,25.4 69.4,27Z', '#c7746a') + p('M60,26 q-1,-4 2,-5 q0,2 1.6,2.4 q0,-2.6 2.6,-3 q-.6,2.4 .6,4 l-1,2.4Z', '#7d431c', 0.9) +
    p('M53.6,33.6 Q58,29 62.6,33 Q59,37.4 53.6,33.6Z', '#fffaf0', 1.1) + c(57.2, 33.7, 1.7, '#3a1d10') + c(56.6, 33.1, 0.6, '#fff') + p('M53,33.6 Q57.6,28 63.2,33 L61.6,33.4 Q57.6,31.6 53,33.6Z', furD, 1) + l('M53.6,33 l-2,-1.4 M55,31.8 l-1.6,-2 M56.8,31 l-.8,-2.2', INK, 0.9) + l('M52,29.4 Q56,26.6 60,27.4', '#6b3a1c', 1.2) +
    l('M43.4,38.8 q1.8,-1.6 3.4,-.2', INK, 1.4) + l('M41.8,43 Q46,45.4 50,43.2 Q53.4,41.6 55.6,43', INK, 1.4) + e(58, 40.6, 2.6, 1.8, '#e4563f', 0, INK, 0, 'opacity=".35"') +
    at(38.6, 46.6, 0.95, 24, s.use(cob));
  // bridle and garlands
  const beads = (d, a, b, w = 3) => l(d, INK, w + 1.6) + l(d, a, w) + l(d, b, w * 0.62, `stroke-dasharray=".1 ${w * 1.05}"`);
  const pom = (x, y, k, col) => c(x, y, k, col, 0.9) + l(`M${x - k * 0.6},${y - k * 0.1} l${k * 0.5},${-k * 0.4} M${x},${y + k * 0.1} l${k * 0.5},${-k * 0.5} M${x - k * 0.3},${y + k * 0.6} l${k * 0.6},${-k * 0.3}`, lite(col, 0.55), 0.6);
  const bridle = beads('M50.6,31.8 Q53,40 49.4,49', C.ver, C.gold, 2.4) + beads('M50.8,37 Q60,41 69.6,30', C.ver, C.gold, 2) + beads('M62.6,25.6 Q66,34 62.6,46.6', C.cob, C.cream, 2.2) + pom(63.4, 24.6, 2.6, C.rani) + pom(67.4, 24, 2, C.gold) + s.put(flower(s, C.rani, C.cream, C.gold), 62.6, 39.6, 0.34) + pom(62.6, 49, 2.3, C.par) + p('M60.8,51 l-1,7 h5.4 l-1.2,-7Z', C.gold, 0.8) + l('M61.6,53 l-.4,4.6 M63.4,53 l.4,4.6', C.ver, 0.7);
  const collar = beads('M64,60.4 Q74,66 82.6,55.6', C.rani, C.cream, 3) + range(5, (i) => pom(65 + i * 4.3, 64.8 + [0, 1.6, 1.6, -0.4, -4][i], 2.2, [C.gold, C.par, C.cob, C.ver, C.gold][i])) + beads('M71,76 Q86,80 95,59', C.ver, C.gold, 3.4) + range(6, (i) => pom(73 + i * 4.4, 81 + [0, 0.8, 0, -3, -8.4, -14][i], 2.5, [C.cob, C.gold, C.rani, C.par, C.gold, C.cob][i])) + p('M80.4,84 h7 l1.6,6.4 h-10.2Z', C.gold, 1.2) + dots([[83.9, 92]], 2.6, C.verD, 0.7) + l('M82,85.6 l-.8,3.6', '#fff', 0.9);

  // ---- the rug and saddle
  const weave = s.pat(8, 8, r(0, 0, 8, 8, C.ver) + p('M4,.6 L7.4,4 L4,7.4 L.6,4Z', C.gold, 0.4) + p('M4,2.4 L5.6,4 L4,5.6 L2.4,4Z', C.cob) + dots([[0, 0], [8, 0], [0, 8], [8, 8]], 1.8, C.cream));
  const rug = s.form('M104,55 C110,40 138,36 148,53 L157,87 Q132,95 101,88Z', weave, [
    p('M98,58 Q128,50 156,57 L157,63 Q128,56 98,64Z', C.par, 0.8), l('M100,61 Q128,53.6 156,60', C.cream, 1.4, 'stroke-dasharray=".1 2.8"'),
    p('M96,78 Q130,86 160,76 L162,96 H94Z', C.cob, 0.9), range(8, (i) => p(`M${101 + i * 7.4},${83 + Math.sin(i / 2.4) * 1.4} l3,-3.4 l3,3.4 l-3,3.4Z`, i % 2 ? C.gold : C.rani, 0.5)),
    p('M98,50 L108,50 L104,96 L94,96Z', '#2a0d3a', 0, INK, 'opacity=".28"'), l('M150,56 L157,86', '#fff3da', 1.6, 'opacity=".6"'),
  ], 2.6) + l(range(15, (i) => `M${102 + i * 3.8},${88.6 + Math.sin((i / 14) * 3.14) * 2.6} v4.6`), INK, 2.6) + l(range(15, (i) => `M${102 + i * 3.8},${88.6 + Math.sin((i / 14) * 3.14) * 2.6} v4.4`), C.gold, 1.4) + dots(Array.from({ length: 8 }, (_, i) => [102 + i * 7.6, 94.4 + Math.sin((i / 7) * 3.14) * 2.6]), 3.2, C.rani, 0.7);
  const seat = p('M103,55 Q101,45 105,41 Q109,42 109,49 Q124,55 146,49 Q147,41 152,40 Q155,46 151,55 Q126,62 103,55Z', C.par, 2) + l('M106,45 q1,5 0,9 M111,53 Q126,57.6 145,52.6 M148.6,46 q1,4 -.6,7', C.gold, 1.1, 'stroke-dasharray="1.4 1"') + dots([[105.4, 42.6], [151.6, 41.6]], 3, C.gold, 0.8);

  // ---- riders: a delighted girl and her terrified father
  const shirt = '#8fd0f5', shirtD = '#4f94c9';
  const check = s.pat(4, 4, r(0, 0, 4, 4, shirt) + l('M2,0 V4 M0,2 H4', '#fff', 0.7) + l('M0,0 V4', shirtD, 0.6));
  const father = s.form('M157,54 C146,49 134,51 129,57 C127.6,62 128.8,70 129,76.4 L140,76.4 C139.6,71 140,67 141.6,64.6 L157,63Z', '#d8b884', [p('M126,54 L133,60 L133,78 L126,78Z M141,64.6 L158,60 V66Z', '#94713f', 0, INK, 'opacity=".7"'), l('M137,60 l-1,14 M131,58 q3,1 5,4', '#94713f', 0.8)], 2) + p('M129.6,75 h11 q1,3 -1,5 h-12.6 q-1.4,-3 2.6,-5Z', SKIN.wheat[0], 1.4) + l('M127.6,79 q1,.8 1.4,-1 M130,79.6 q1,.4 1.2,-1.4', SKIN.wheat[1], 0.6) +
    s.form('M133,37 C138,33 149,34 153,39 C157,46 158,53 157,60 L134,61 C134,52 131,44 133,37Z', check, [p('M132,36 C134,46 136,54 136,62 L128,62 L128,36Z', shirtD, 0, INK, 'opacity=".55"'), l('M147,42 q3,8 3,18', shirtD, 0.9)], 2.2) + p('M137.6,35.4 L141,41 L144.6,35 L142,33 L138.6,33.4Z', C.cream, 1) + p('M140,38 l2.4,0 l1,12 l-2.4,3 l-2,-3Z', C.ver, 0.9) + l('M140,43 l2.4,-1.6 M139.8,47 l3,-2', C.gold, 0.8);
  const girl = limb([[121, 53], [111, 57], [112.6, 68]], 6, SKIN.wheat[0], { shade: SKIN.wheat[1], hi: SKIN.wheat[2], side: -1 }) + p('M108.6,68 h7.4 q.6,2.6 -.6,4 h-9 q-.6,-3 2.2,-4Z', C.cream, 1.1) + l('M107,71 h8', C.ver, 0.9) +
    s.form('M113,35.6 C117,33 123,33 126,36 L133,57 Q120,62 105,56Z', C.rani, [p('M112,34 L116,60 L102,60Z', '#a3205d', 0, INK, 'opacity=".55"'), l('M106,54.6 Q119,59.6 132,55.4', C.gold, 1.4), l('M117,40 l-3,16 M122,40 l2,16', '#a3205d', 0.8), dots([[119, 44], [122, 49], [116, 50], [126, 52], [111, 52]], 1.7, C.cream)], 2);
  const phirki = (cls) => l('M102,30 L97,12', INK, 2.4) + l('M102,30 L97,12', C.cream, 1.2) + g(cls ? 'class="spin"' : '', at(97, 13.4, 1, 14, range(4, (i) => `<path transform="rotate(${i * 90})" d="M0,0 C1,-5 6,-9 9,-7 C8,-3 4,-1 0,0Z" fill="${[C.gold, C.par, C.ver, C.teal][i]}" stroke-width="1.1"/>`), l('M2,-3.4 Q4.6,-6 7.4,-6.4', '#fff', 0.7), c(0, 0, 1.6, C.cream, 0.8)));
  const girlArms = limb([[115, 38], [106, 37], [102.6, 28]], 4.6, C.rani, { shade: '#a3205d', side: -1 }) + at(102.6, 28, 0.62, -100, hand('grip', SKIN.wheat, 1.6));
  const tails = p('M-9,-6 C-17,-13 -21,-6 -17,3 Q-13,3 -10,0Z', '#2a1712', 1.5) + e(-10.4, -5, 2, 2.2, C.gold, 0.9) + p('M9,-9 C15,-17 21,-11 19,-2 Q14,0 11,-3Z', '#2a1712', 1.5) + e(10.6, -8, 2, 2.2, C.gold, 0.9);
  const girlHead = head(s, { x: 119, y: 25.6, s: 0.72, dir: -1, light: 1, skin: SKIN.wheat, eyes: 'happy', mouth: 'grin', hair: 'fringe', hairC: '#2a1712', under: tails, blush: 0.5 });
  const specs = l('M1.8,-.6 h2 M-4.2,-1 L-8,-2', INK, 1) + p('M-4.4,-2.6 h6 v5 q-3,1.4 -6,0Z M3.8,-2.8 h5.6 v5 q-3,1.4 -5.6,0Z', '#dff4ff', 1.1, INK, 'fill-opacity=".25"');
  const fatherHead = (o) => head(s, { x: 142, y: 22.4, s: 0.84, dir: -1, light: 1, skin: SKIN.wheat, eyes: 'wide', gaze: [0.4, 0.9], brow: 2.6, mouth: 'grit', mo: null, hair: 'short', hairC: '#3a2418', face: specs + p('M3.4,5.2 Q6.6,4.8 8,7 Q5.6,7 3.6,6.8 Q1.4,7.2 -.8,7.4 Q.4,5 3.4,5.2Z', '#3a2418', 0.4), ...o }) + p('M152.6,13 q2.4,3.4 0,5 q-2.4,-1.6 0,-5Z M155,22 q2,3 0,4.4 q-2,-1.4 0,-4.4Z', '#8fe0ff', 0.7);
  const hug = limb([[138, 42], [133, 53], [115, 48.6]], 7.4, shirt, { shade: shirtD, side: -1 }) + at(117.6, 49, [-0.9, 0.9], -6, hand('grip', SKIN.wheat, 1.4)) + r(121, 45.6, 3.4, 6.6, '#3a3a4c', 0.7, 0.8) + c(122.7, 48.8, 1.5, C.gold, 0.4);

  // ---- camel man
  const ajrak = s.pat(6, 6, r(0, 0, 6, 6, '#8f1f2a') + p('M3,.4 L5.6,3 L3,5.6 L.4,3Z', '#1d2f7a') + c(3, 3, 1, C.cream) + dots([[0, 0], [6, 0], [0, 6], [6, 6]], 1.5, C.cream) + dots([[3, 0], [0, 3], [6, 3], [3, 6]], 0.8, C.gold));
  const kam = '#f4ead2', kamD = '#b99f86';
  const man = p('M37,146 L36,172 h13 l3,-20 l3,20 h12 L67,146Z', dark(kam, 0.12), 2.4) + l('M44,152 v18 M60,152 v18', kamD, 1) + p('M33,171 h16 l.6,5 h-18 q-1,-3 1.4,-5Z M54,171 h14 q3,2 2.4,5 h-17Z', C.woodD, 1.6) + l('M36,173.6 h11 M57,173.6 h11', C.gold, 0.9) +
    s.form('M41,97 C45,93 57,93 62,97 C66,104 68,120 71,152 Q52,157 31,152 C33,122 36,104 41,97Z', kam, [p('M40,94 L46,156 L28,156 L32,100Z', kamD, 0, INK, 'opacity=".6"'), l('M50,112 q-1,16 -3,36 M61,110 q2,16 4,38', kamD, 1.1), dots(Array.from({ length: 24 }, (_, i) => [36 + (i % 4) * 9 + (Math.floor(i / 4) % 2) * 4.5, 104 + Math.floor(i / 4) * 7]), 1.5, '#7fa6e0'),
      p('M46,92 H63 V116 L54.5,124 L46,116Z', ajrak, 1) + l('M46.8,95 V115.6 L54.5,122.8 L62.2,115.6 V95', C.gold, 1.2, 'stroke-dasharray=".1 2.1"') + dots([[54.5, 99], [54.5, 105], [54.5, 111], [54.5, 117], [50, 102], [59, 102], [50, 108], [59, 108], [50, 114], [59, 114]], 2, '#e8fbff', 0.5),
      p('M26,139 Q52,146 76,139 V160 H26Z', ajrak, 1) + l('M28,137.6 Q52,144.6 74,137.6', C.gold, 1.2, 'stroke-dasharray=".1 2"'), l('M31,148 Q52,153 71,148', C.cob, 1.6), l('M31,148 Q52,153 71,148', C.gold, 0.8, 'stroke-dasharray=".1 2"')], 2.8) +
    limb([[43, 101], [36, 114], [42, 125]], 8, kam, { shade: kamD, side: -1 }) + p('M46.6,88 h9.6 l1.4,7 q-6,5 -12.4,0Z', SKIN.brown[1], 1.3) +
    s.form('M41,96 Q51,104 61.4,95 L65,100 Q58,108 51,107 L48,136 L37,135 L40,106Z', ajrak, [p('M38,104 L42,138 L34,138Z', '#1c0f24', 0, INK, 'opacity=".4"')], 2) + l('M37.4,135 l-.4,4 M40,135.4 v4 M43,135.6 v4 M46,136 v4', C.cream, 0.9) +
    head(s, { x: 51.4, y: 80.4, s: 0.86, dir: 1, light: 1, skin: SKIN.brown, eyes: 'happy', mouth: 'grin', mo: 'thick', hairC: '#1f130f', hair: (h) => HAIR.topi(h, '#d8322a', C.gold), stubble: true, w: 1.9 });
  const cord = (d) => l(d, INK, 2.4) + l(d, '#ffe0a0', 1.2, 'stroke-dasharray="2 1"');
  const rope = cord('M49.4,49.6 C56,58 74,66 73.4,92');
  const ropeArm = limb([[60, 101], [68, 110], [72.6, 98]], 8, kam, { shade: kamD, side: -1 }) + l('M69,101.6 l7,2', INK, 5) + l('M69,101.6 l7,2', '#8f1f2a', 3.4) + l('M69,101.6 l7,2', C.cream, 1.1, 'stroke-dasharray=".1 1.8"') + at(72.8, 97, 0.9, -84, hand('grip', SKIN.brown, 1.4)) + l('M73,99 q6,8 2,16 q-3,3 -5,0', INK, 2) + l('M73,99 q6,8 2,16 q-3,3 -5,0', '#ffe0a0', 0.9);

  // ---- a crab going home with somebody's slipper
  const crab = at(127, 124, 1, 0, l('M-6,3 l-4,3 M-5,4.6 l-2.4,3.4 M6,3 l4,3 M5,4.6 l2.4,3.4 M-7,.6 l-4,.6 M7,.6 l4,.6', INK, 1.6) + l('M-5,-2 L-8,-7 M5,-2 L8,-7', INK, 2.6) + l('M-5,-2 L-8,-7 M5,-2 L8,-7', '#ff5a3c', 1.3) + p('M-11,-9.6 Q0,-13.4 11.4,-9.4 Q12,-6.6 9,-6.8 Q0,-9.6 -9,-6.8 Q-12,-6.8 -11,-9.6Z', C.teal, 1.2) + l('M-9,-8.4 Q0,-11.4 9.4,-8.2', '#bff4fa', 0.8) + l('M1,-10.8 Q5,-15.4 8,-9.8 M1,-10.8 Q3,-14 -.6,-10.6', INK, 1.8) + l('M1,-10.8 Q5,-15.4 8,-9.8', C.gold, 0.8) + p('M-9.4,-8.6 q-1.6,2.6 .6,3.6 q2.6,-.4 2,-2.6Z M9.4,-8.6 q1.6,2.6 -.6,3.6 q-2.6,-.4 -2,-2.6Z', '#ff5a3c', 1) + p('M-7.6,2 C-7.6,-4 7.6,-4 7.6,2 C6,6.4 -6,6.4 -7.6,2Z', '#ff5a3c', 1.4) + p('M-6,3.4 Q0,7 6,3.4 Q3,5.8 0,5.8 Q-3,5.8 -6,3.4Z', '#b02a1c') + l('M-2.4,-2 v-2.6 M2.4,-2 v-2.6', INK, 1) + dots([[-2.4, -4.8], [2.4, -4.8]], 2.6, '#fff', 0.5) + dots([[-2, -4.8], [2.8, -4.8]], 1, INK) + l('M-1.8,2.2 q1.8,1.4 3.6,0 M-4.6,-.4 q1,-1 2,-1', INK, 0.7));

  const scene = [sky, sea, boat, sand, far], cuffs = [anklet(94, 103, 10.4), anklet(156, 103.4, 11)];
  const legsAll = [legFar, anklet(78, 104, 7), anklet(173, 105.6, 7), legs, cuffs], animal = [camel, bridle, hd, collar, rug, father, seat, girl];
  if (!joke) return s.out([scene, bhutta, shadow, tail, legsAll, crab, animal, phirki(), fatherHead({}), girlHead, girlArms, hug, man, rope, ropeArm]);

  // ---- the joke: up was cheap, coming down costs extra. The camel jacks itself up until somebody pays.
  const gull = at(0, 0, 1, 0, l('M-1.4,0 v3 M1.4,0 v3', C.mar, 1), p('M-9,-3 C-6,-8 2,-9 5,-6.6 C6,-10 11,-9.6 10.8,-6.4 L14.4,-5.4 L10.6,-4.6 C9,-.6 3,1.4 -2,.2 L-11,-.4Z', '#fffaf0', 1.3), p('M-10,-2 C-5,-5.4 1,-5 3,-2.6 C0,-.4 -5,0 -11,-.4Z', '#9db4c8', 0.8), p('M10.8,-6.4 l3.8,1 l-4,.8Z', C.mar, 0.5), c(8.2, -7, 0.8, INK));
  const bill = (rot, col) => at(0, 0, 0.92, rot, at(6, 0, 1, 0, note(col)));
  const say = bubble(62, 88, 44, 30, 1, at(-9, 0, 1.1, 0, p('M-3,-9 h6 v8 h5 l-8,9.4 l-8,-9.4 h5Z', C.ver, 1.6), l('M-1,-7 v7', '#ff9a8a', 1.2)), at(5, 4, 1, 0, bill(-62, '#7a5bd0'), bill(-34, '#e0704a'), bill(-6, '#4fa86a')));
  return s.out([scene, bhutta, act('dim', shadow), act('legs', legsAll), crab, act('body', tail, animal, phirki('spin'), until(0.8, fatherHead({})), later(0.8, fatherHead({ mouth: 'shout', gaze: [0.2, 1.2] })), girlHead, girlArms, hug), man, until(0.72, rope), later(0.72, until(1.14, cord('M58.6,44 C64,56 76,70 73.4,92'))), later(1.14, until(1.56, cord('M67,39 C71,54 78,72 73.4,92'))), later(1.56, cord('M76,33.6 C78,52 80,72 73.4,92')), ropeArm, act('land', at(133, 9, 0.8, 0, gull)), pop(2, 62, 88, say)], `${MOVES}
    .body{transform-origin:120px 8px;animation:body 1.3s .5s linear both}
    @keyframes body{0%{transform:none}20%,30%{transform:scale(.87)}34%{transform:scale(.88)}54%,64%{transform:scale(.75)}68%{transform:scale(.76)}90%{transform:scale(.6)}100%{transform:scale(.62)}}
    .legs{transform-origin:120px 132px;animation:legs 1.3s .5s linear both}
    @keyframes legs{0%{transform:none}20%,30%{transform:scale(.87,1.206)}34%{transform:scale(.88,1.19)}54%,64%{transform:scale(.75,1.396)}68%{transform:scale(.76,1.38)}90%{transform:scale(.6,1.633)}100%{transform:scale(.62,1.602)}}
    .dim{transform-origin:130px 131px;animation:dim 1.3s .5s both}@keyframes dim{to{transform:scale(.66)}}
    .spin{transform-origin:97px 13.4px;animation:spin 2.4s .3s ease-out both}@keyframes spin{to{transform:rotate(1800deg)}}
    .land{animation:land .6s 1.9s ease-out both}@keyframes land{from{transform:translate(90px,-50px)}}`);
}
const id = 'karachi-sea-view';
save(id, seaView(new Sheet(id), false));
save(`${id}-egg`, seaView(new Sheet(`${id}-egg`), true));
