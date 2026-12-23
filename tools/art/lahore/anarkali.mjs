import { C, INK, SKIN, arch, at, awning, bricks, bulbs, c, catAsleep, crow, dark, dots, e, f1, face, flower, g, hand, head, jharoka, kite, l, limb, lite, p, r, range, rng, strip } from '../kit-a.mjs';

/** Bangle seen from above and in front, w wide. Its colour comes from `color` on the <use>. */
const ring = (s, w, gota = false) => {
  const rx = w / 2, ry = w * 0.17;
  return s.sym(`ring${w}${gota}`, () => e(0, 0, rx, ry, 'none', 4.2) + e(0, 0, rx, ry, 'none', 2.9, 'currentColor') +
    (gota ? e(0, 0, rx, ry, 'none', 1.2, C.gold, 0, 'stroke-dasharray=".1 2.1"') : e(0, 0.8, rx, ry, 'none', 0.7, '#000', 0, 'opacity=".3"')) +
    l(`M${-rx * 0.86},${ry * 0.5} Q${-rx * 0.6},${ry * 0.86} ${-rx * 0.3},${ry * 0.95}`, '#fff', 0.9) + l(`M${rx * 0.5},${ry * 0.87} L${rx * 0.62},${ry * 0.78}`, '#fff', 0.8));
};
const GLASS = ['#e5408b', '#ffd34d', '#1fa35a', '#e4382b', '#ff8a1f', '#2a7de0', '#9a4be0', '#17b8b0', '#ffd34d', '#c81e5a'];

// ---------- Anarkali Bazaar: a bangle stall, an afternoon ----------
export default function anarkali(s, joke) {
  const rand = rng(11);
  const still = !joke;
  const sky = r(0, 0, 240, 110, s.lin([[0, '#1f9fb8'], [0.45, '#8fd6c0'], [0.75, '#ffe09a'], [1, '#ffb064']]));
  const clouds = p('M40,30 q4,-6 10,-3 q5,-7 13,-2 q8,-2 9,4 q7,0 7,5 q-20,4 -40,1 q-3,-3 1,-5Z', '#fff6df') + l('M46,31 q5,-3 9,0 M60,30 q5,-3 9,1', '#ffd9a0', 1) + p('M78,14 q3,-4 7,-2 q4,-4 9,0 q6,0 6,4 q-12,3 -23,1Z', '#fff6df');

  // ---- far houses at the end of the street
  let far = '';
  const house = (x, y, w, h, col, seed) => {
    const q = rng(seed);
    let o = r(x, y, w, h, col, 0.8, 0, '#8a4a3c') + r(x + w * 0.66, y, w * 0.34, h, dark(col, 0.14)) + r(x - 1, y - 1.6, w + 2, 2.4, lite(col, 0.4), 0.6, 0, '#8a4a3c');
    let shut = '', lit = '', sill = '';
    for (let j = 0; j < Math.floor(h / 13); j++) for (let i = 0; i < Math.floor(w / 7); i++) {
      const a = arch(x + 2 + i * 7, y + 5 + j * 13, 4, 7);
      if (q() > 0.5) shut += a; else lit += a;
      sill += `M${x + 1.4 + i * 7},${y + 12.6 + j * 13} h5.2`;
    }
    return o + p(shut, '#7a4a63', 0.5, '#8a4a3c') + p(lit, '#ffd77a', 0.5, '#8a4a3c') + l(sill, lite(col, 0.5), 1.2);
  };
  far += house(33, 47, 16, 60, '#e79a6a', 1) + house(82, 40, 18, 70, '#de8f73', 2) + house(68, 52, 15, 60, '#e8a48c', 4);
  far += r(70, 45, 7, 6, '#3f8fa8', 0.6, 1) + r(85, 32, 8, 7, '#3f8fa8', 0.6, 1) + l('M85,35 h8 M70,48 h7', '#7fc0cc', 0.6);
  far += kite(78, 13, 0.95, C.rani, C.gold, 24) + kite(43, 9, 0.6, C.cob, C.cream, -18) + kite(89, 33, 0.36, C.par, C.gold, 12);

  // ---- old brick house on the left with a carved balcony
  const wall = bricks(s, '#c4583a', { w: 6, h: 2.8, seed: 5 });
  let left = r(-2, -2, 38, 116, wall, 1.6) + r(30, -2, 6, 116, '#3a1020', 0, 0, INK, 'opacity=".3"') + r(-2, 5, 40, 3, '#e8b27a', 0.8) + r(-2, 8, 38, 1.6, '#7a2f22') + range(8, (i) => r(1 + i * 4.6, 9, 2.4, 3, '#e8b27a', 0.4));
  left += jharoka(s, 3, 18, 28, 36, { wood: '#8b4a24', curtain: C.par });
  // the lady upstairs lets down her shopping basket, with a kitten in it
  left += at(17, 37, 0.8, 0, face({ fem: true, skin: SKIN.wheat, hair: 'dupatta', hat: C.gold, mood: 'open' }));
  left += l('M26,43 Q35,44 36.4,50 L36.6,70', '#fff3da', 0.7) + p('M31.6,75 h10 l-1.6,7 h-7Z', '#d99a3c', 1) + l('M32,77 h9 M32.4,79.4 h8.2 M34.4,75 l.6,7 M37,75 v7 M39.4,75 l-.6,7', '#8a5316', 0.5) + l('M32,75 Q36.6,64 41.2,75', INK, 0.9) + p('M33.6,75 q-.6,-5 .6,-7 l1.6,1.4 h1.8 l1.6,-1.4 q1.4,2 .6,7Z', '#6d6a78', 0.7) + c(35.6, 71.8, 0.5, '#ffe27a') + c(38, 71.8, 0.5, '#ffe27a');
  left += r(-2, 64, 32, 50, '#43203a', 1.2) + awning(s, -6, 60, 40, 7, C.par, C.cream, { n: 7, slant: 3, drop: 4, w: 1.2 });
  // cloth hanging in the next shop
  left += range(5, (i) => p(`M${1 + i * 6},73 h5.4 l.8,${26 + (i % 2) * 5} q-3,2 -6.6,0Z`, [C.gold, C.cob, C.rani, C.mar, C.teal][i], 0.7) + l(`M${2.8 + i * 6},75 l-.2,22 M${4.8 + i * 6},75 l.5,23`, dark([C.gold, C.cob, C.rani, C.mar, C.teal][i], 0.3), 0.6) + l(`M${1.2 + i * 6},${93 + (i % 2) * 5} h6`, C.cream, 0.9, 'stroke-dasharray=".6 1.2"'));

  left += r(-2, 108, 100, 74, s.pat(9, 5, r(0, 0, 9, 5, '#6d3a4e') + p('M.6,.6 h5.6 v3.8 h-5.6Z M7,.6 h2 v3.8 h-2Z', '#a8566a') + l('M1,1 h4.8', '#d98a8e', 0.5))) + r(-2, 108, 100, 2, '#1c0f24', 0, 0, INK, 'opacity=".45"') +
    range(3, (i) => r(2 + i * 9.4, 100 - i * 2, 8, 10 + i * 2, [C.ver, C.teal, C.gold][i], 1, 1.6) + l(`M${3 + i * 9.4},${103 - i * 2} h6 M${3 + i * 9.4},${106 - i * 2} h6`, C.cream, 0.7) + e(6 + i * 9.4, 100 - i * 2, 4, 1.8, C.cream, 0.8) + l(`M${4 + i * 9.4},${100 - i * 2} a2,.8 0 1 1 2,.8`, INK, 0.5));

  // ---- wires and a crow that has stolen a bangle
  const wires = l('M-4,14 Q50,30 104,8 M-4,18 Q48,36 104,12 M20,-2 Q60,24 104,16', '#3a2730', 0.6) + at(51, 22.6, 0.95, 0, crow(1), e(10.4, -4.6, 2.6, 3.4, 'none', 1.4), e(10.4, -4.6, 2.6, 3.4, 'none', 0.8, C.gold));

  // ---- inside of the stall: rods full of bangles
  const plum = '#54163f';
  let shop = r(94, 0, 150, 112, s.lin([[0, '#7a2450'], [0.5, plum], [1, '#35102e']]));
  const roll = s.sym('roll', () => range(9, (i) => r(i * 2, -5.4 + (i % 3 === 1 ? 0.3 : 0), 1.8, 10.8, i % 3 === 2 ? C.gold : 'inherit', 0, 0.9)) + r(0, -3.6, 18, 1.4, '#fff', 0, 0, INK, 'opacity=".38"') + r(0, 2.6, 18, 2.8, '#1c0f24', 0, 0, INK, 'opacity=".35"') + r(-0.3, -5.6, 18.4, 11.4, 'none', 0.7, 1));
  const cols = ['#d43a7c', '#2f8f5b', '#d8442f', '#2f67c8', '#e08a26', '#8848bd', '#1c9a9a'];
  for (let j = 0; j < 5; j++) {
    const y = 36 + j * 14.5;
    shop += r(96, y - 0.9, 146, 1.8, C.woodL, 0.6);
    shop += s.use(s.sym(`row${j % 2}`, () => range(8, (i) => s.use(roll, 99 + i * 18.6 + (j % 2) * 7, 0, `fill="${cols[(i * 3 + j * 2) % 7]}"`)) + r(94, 6.6, 150, 3, '#1c0f24', 0, 0, INK, 'opacity=".4"')), 0, y);
  }
  shop = g('', shop, r(94, 0, 150, 112, plum, 0, 0, INK, 'opacity=".52"'), c(150, 44, 50, s.glow('#ff9a3c'), 0, INK, 'opacity=".6"'));

  // ---- things hanging from the roof of the stall
  const loop = (i) => `M${-8.4 + i * 2},6 a5.4,6.4 0 1 0 10.8,0 a5.4,6.4 0 1 0 -10.8,0`;
  const hoopK = s.sym('hoop', () => range(4, (i) => l(loop(i), INK, 2.2) + l(loop(i), i === 1 ? C.gold : 'currentColor', 1.3)) + l('M-6,2.6 q1,-2 2.6,-2.6', '#fff', 0.7));
  const hoop = (x, y, col) => l(`M${x},22 V${y}`, INK, 0.6) + s.use(hoopK, x, y, `color="${col}"`);
  const parK = s.sym('par', () => l('M0,20 V34', INK, 2.4) + l('M0,20 V34', '#5b3a44', 1.4, 'stroke-dasharray="1.4 1.2"') + c(0, 35, 2, C.gold, 0.7) + p('M-4,37 l-1.2,10 h3.4 l-1,-10Z M2,37 l-1.2,10 h3.4 l-1,-10Z', 'currentColor', 0.6) + p('M-1,37 l-1.2,10 h3.4 l-1,-10Z', C.gold, 0.6) + l('M-4,45 h8.6', '#fff3da', 0.6));
  const paranda = (x, col) => s.use(parK, x, 0, `color="${col}"`);
  const hang = hoop(108, 27, C.rani) + paranda(119, C.ver) + hoop(167, 25, C.par) + paranda(224, C.cob) + hoop(212, 24, C.mar);

  // ---- the seller
  const vest = '#1f9e58', vestD = '#0f6237';
  const kurta = '#fff0d2';
  const body = s.form('M131,72 C121,76 113,81 111,94 L108,124 L178,124 L174,95 C172,82 163,76 153,72 Z', kurta, [p('M156,70 C176,80 176,100 178,126 L150,126Z', '#d9b88c', 0, INK, 'opacity=".7"'), l('M116,92 q3,8 1,16 M170,96 q-3,6 -2,12', '#c79f74', 1)], 2.6) +
    s.form('M131,74 C126,82 124,96 124,124 L141,124 L141,92 Z', vest, [p('M124,100 q8,4 18,2 v24 h-18Z', vestD, 0, INK, 'opacity=".45"'), l('M129,80 q-3,12 -3,40', lite(vest, 0.4), 1.2)], 1.8) +
    s.form('M153,74 C160,82 163,96 163,124 L144,124 L143,92 Z', vest, [p('M153,72 C157,88 156,104 154,126 L166,126 L166,72Z', vestD, 0, INK, 'opacity=".7"')], 1.8) +
    l('M131.6,76 C132,86 137,90 139.6,94 V122 M152.6,76 C152,86 148,90 145.4,94 V122', C.gold, 1.4) + l('M131.6,76 C132,86 137,90 139.6,94 V122 M152.6,76 C152,86 148,90 145.4,94 V122', C.ver, 0.7, 'stroke-dasharray=".1 2"') +
    r(150, 98, 9, 8, vestD, 0.8, 0.8) + l('M150.6,100 h7.8', C.gold, 0.7) + l('M153,98 v-4 M155.4,98 v-4.6', C.cob, 1.4) +
    p('M136,60 L150,60 L152.6,75 Q142,82 131.8,75Z', SKIN.tan[1], 1.6) + p('M137,70 Q142,74 149,69 L151,75 Q142,80 133,75Z', SKIN.tan[0]) + p('M131,73 Q142,83 153,73 L154.6,77 L142.6,91 L129.6,77Z', kurta, 1.4) + l('M142.4,82 V120', '#c79f74', 0.8) + c(142.2, 95, 0.9, C.ver, 0.4) + c(142.2, 102, 0.9, C.ver, 0.4) + c(142.2, 87, 0.9, C.ver, 0.4);
  const cloth = s.pat(3.4, 3.4, r(0, 0, 3.4, 3.4, C.cream) + r(0, 0, 1.7, 3.4, C.ver, 0, 0, INK, 'opacity=".65"') + r(0, 0, 3.4, 1.7, C.ver, 0, 0, INK, 'opacity=".65"'));
  const rumaal = s.form('M121,75 Q128,70 133,75 L130,110 L117,107Z', cloth, l('M126,76 L122,106', C.verD, 0.8), 1.5) + l('M117,107 l-.6,4 M120,108 l-.4,4 M123,108.4 l-.2,4 M126,109 v4 M129,110 l.2,3.6', C.ver, 0.9);
  const armL = limb([[118, 86], [106, 104], [118, 104.5]], 11, kurta, { shade: '#d9b88c', hi: '#fffdf2' });
  const armR = limb([[166, 84], [175, 98], [180.6, 78]], 10.5, kurta, { shade: '#d9b88c', hi: '#fffdf2' }) + limb([[179.6, 80], [180.4, 71]], 6.4, SKIN.tan[0], { cap: 'butt', shade: SKIN.tan[1], hi: SKIN.tan[2] }) + l('M175.6,80.4 L186,82', '#c79f74', 1.6);
  const sellerHead = (o) => head(s, { x: 142.6, y: 49, s: 1.28, dir: -1, light: -1, skin: SKIN.tan, hair: 'short', mo: 'curl', hairC: '#2a1712', stubble: true, w: 2, ...o });

  // ---- towers of bangles
  const pulled = 13;
  const tower = (x, base, n, w, from, cls) => {
    let o = '';
    for (let i = 0; i < n; i++) {
      // still picture: four alike bangles are one piece
      const four = (i + from) % 4 === 0 && i + 3 < n && !cls && !(w === 34 && i <= pulled && i + 3 >= pulled);
      if (four) {
        const k = s.sym(`four${w}`, () => range(4, (j) => s.use(ring(s, w, j === 3), [0.5, -0.6, 0.3, -0.2][j], -j * 2.75, j === 3 ? 'color="#c81e5a"' : '')));
        o += s.use(k, x + (rand() - 0.5), base - i * 2.75, `color="${GLASS[Math.floor((i + from) / 4) % GLASS.length]}"`);
        i += 3;
        continue;
      }
      const gota = (i + from) % 4 === 3;
      const k = ring(s, w, gota), col = gota ? '#c81e5a' : GLASS[Math.floor((i + from) / 4) % GLASS.length];
      const jx = (rand() - 0.5) * 1.6 - (w === 34 && i === pulled ? 8 : 0);
      const move = cls ? cls(i, x + jx, base - i * 2.75) : '';
      o += move ? g(move, s.use(k, x + jx, base - i * 2.75, `color="${col}"`)) : s.use(k, x + jx, base - i * 2.75, `color="${col}"`);
    }
    return o;
  };
  const bigTower = tower(195, 105, 24, 34, 0, still ? undefined : fallOf);
  const lidTop = still ? e(195, 41.7, 15.6, 4.4, '#2a0d22') + e(195, 43, 13.6, 3, '#54163f') : '';
  function fallOf(i) {
    // each one hops up, then tumbles past the counter and out of the picture
    const q = rng(i + 40), wild = (q() - 0.6) * 130;
    const rest = { 2: [-13, 2, 366], 5: [5, 7, -358], 9: [10, 18, 351], 17: [-14, 41, 368] }[i]; // these stay on the counter
    return i === pulled ? 'opacity="0"' : `class="fall" style="--x:${f1(rest?.[0] ?? wild)}px;--y:${f1(rest?.[1] ?? 150 + q() * 40)}px;--t:${rest?.[2] ?? Math.round((q() - 0.5) * 520)}deg;--u:${f1(-14 - q() * 34)}px;animation-delay:${(1.15 + (24 - i) * 0.018).toFixed(2)}s"`;
  }
  const small = tower(122, 104, 8, 24, 5) + e(122, 84.6, 10.4, 2.8, '#2a0d22');
  const third = tower(226, 104, 15, 26, 13);

  // ---- counter
  let counter = p('M92,103 H244 V112 H90Z', '#d98c46', 2) + l('M94,106 h146 M96,108.6 h50 M156,109 h60', '#a55f28', 0.6) + p('M90,112 H244 V182 H90Z', '#1f58c9', 2) + r(90, 112, 154, 3, '#1c0f24', 0, 0, INK, 'opacity=".35"') + strip(s, 90, 113, 154, C.ver, C.gold, C.cob, 5.6);
  const fl = flower(s, C.rani, C.cream, C.gold), fl2 = flower(s, C.mar, C.ver, C.cream);
  counter += range(5, (i) => s.put(i % 2 ? fl2 : fl, 106 + i * 30, 131, 0.95)) + range(5, (i) => p(`M${121 + i * 30},122 q5,9 0,18 q-5,-9 0,-18Z`, C.gold, 0.8) + p(`M${121 + i * 30},125 q2.6,6 0,12 q-2.6,-6 0,-12Z`, C.ver) + l(`M${113 + i * 30},124 q6,-2 7,4 M${129 + i * 30},124 q-6,-2 -7,4`, '#8fd6ff', 0.9)) + strip(s, 90, 144, 154, C.par, C.cream, C.ver, 5.6);
  counter += p('M94,103.4 h12 l2,4.6 h-15Z', '#7a2450', 0.9) + range(6, (i) => e(96.6 + i * 1.7, 105, 1, 2.2, 'none', 1, GLASS[i])); // little open box
  const cat = at(153, 105, 1.05, 0, catAsleep(s), e(-14.6, -13, 3, 1.2, 'none', 1.6, INK, -20), e(-14.6, -13, 3, 1.2, 'none', 0.9, C.gold, -20));

  // ---- pole and roof
  const pole = r(93, 14, 5.4, 92, C.cream, 1.8) + s.form('M93.4,14 h4.6 v92 h-4.6Z', C.cream, range(12, (i) => p(`M92,${16 + i * 8} l8,-5 v3.6 l-8,5Z`, i % 2 ? C.ver : C.cob)), 0) + r(91.6, 100, 8.2, 5, C.gold, 1.2);
  const roof = awning(s, 86, -3, 164, 19, C.ver, C.cream, { n: 14, slant: 5, drop: 7, w: 2.6 });
  const lamp = l('M168,19 v4', INK, 1) + bulbs(s, 160, 22, 176, 22, 0, 1, { s: 1.5, glow: 9, wire: 0 }) + bulbs(s, 90, 21, 160, 22, 3, 5, { s: 0.8, glow: 6, cols: ['#ffe27a', '#ff9ad0', '#9df0b8'] }) + bulbs(s, 176, 22, 244, 21, 3, 5, { s: 0.8, glow: 6, cols: ['#ffe27a', '#9ad8ff', '#ffb08a'] });

  // ---- the customer
  const dup = C.rani, dupD = '#a81f63', gota = C.gold;
  const buti = s.pat(7, 7, r(0, 0, 7, 7, C.cob) + p('M2,1 q2,2 0,4 q-2,-2 0,-4Z', C.gold) + c(5.4, 5.4, 0.8, '#9fd0ff') + c(5.4, 3.6, 0.4, C.cream));
  const spots = s.pat(6, 6, r(0, 0, 6, 6, dup) + c(1.5, 1.5, 0.7, C.gold) + c(4.5, 4.5, 0.7, '#ffc2dd'));
  const back = s.form('M48,66 C44,80 32,86 26,102 C19,120 18,150 18,184 L64,184 L66,80 Z', spots, [p('M50,60 C42,90 38,130 42,184 L70,184 L70,50Z', dupD, 0, INK, 'opacity=".6"'), l('M36,92 q-9,24 -8,60 M43,88 q-9,30 -7,70', dupD, 1.2), l('M32,97 q-8,24 -8,56', '#ff8fc0', 1)], 3.4);
  const torso = s.form('M50,83 C58,79 76,79 86,86 C93,94 94,120 98,184 L32,184 C33,140 36,98 50,83Z', buti, [p('M80,84 C86,100 86,140 88,184 L104,184 L100,80Z', C.cobD, 0, INK, 'opacity=".6"'), p('M60,80 Q70,100 82,80 L84,96 Q72,112 58,96Z', C.gold, 0.8), p('M62,80 Q70,94 80,80 L81,92 Q71,104 61,92Z', C.ver), l('M61,93 Q71,106 82,93', C.cream, 0.9, 'stroke-dasharray=".1 1.9"'), l('M50,110 q3,20 0,60 M74,112 q3,30 2,60', C.cobD, 1.1)], 3);
  const neck = p('M60,64 L74,66 L77,82 Q70,90 61,82Z', SKIN.wheat[1], 1.4) + l('M62,82 Q69,89 76.6,81', C.gold, 1.6) + l('M62,82 Q69,89 76.6,81', INK, 0.4) + c(69.4, 87.4, 1.6, C.ver, 0.6) + c(66, 86.2, 0.9, C.gold, 0.4) + c(73, 86, 0.9, C.gold, 0.4);
  const drape = s.form('M47,78 C50,90 62,97 78,95 C84,94 88,90 87,86 C92,92 92,99 88,103 C72,112 50,106 39,90Z', spots, [p('M42,92 C54,106 74,108 92,96 L90,110 L40,108Z', dupD, 0, INK, 'opacity=".6"'), l('M50,86 C58,98 72,101 86,95', '#ffc2dd', 0.8)], 1.8) + l('M40,91 C52,107 72,110 88,102', gota, 1.5) + l('M40,91 C52,107 72,110 88,102', C.ver, 0.6, 'stroke-dasharray=".1 1.8"');
  const auntyHair = (h) => p('M-7.6,4 C-10,-6 -7,-15 1,-15.4 C8,-15.4 11.6,-9 10.2,-3 C9.6,-7 6,-10 2.8,-11 C-2,-10 -6,-6 -7.6,4Z', h, 0.8) + l('M-6,-6 Q-3,-11 2,-12.6 M9.4,-7 Q7,-10.6 3.4,-12.4', lite(h, 0.35), 0.6);
  const scarf = p('M10.8,-7 C10,-15.6 4,-18.8 -1.4,-18.4 C-10.8,-17.8 -15,-10 -14.4,0 C-14,9 -15,15 -16.4,22 L-6.4,22 C-5.4,14 -7.4,8 -8,2 C-8.6,-6 -5,-13 2.4,-13.2 C6.6,-13.2 9,-10.6 10.8,-7Z', spots, 2.2) + p('M-9,-13 C-14,-6 -12,8 -14.6,20 L-11,21 C-9.6,8 -11.6,-2 -7,-12Z', dupD, 0, INK, 'opacity=".5"') + l('M-3,-17 Q-9,-13 -10.6,-4 M2,-16.6 Q-3,-15.6 -6,-12', '#ffc2dd', 0.7) + l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,8 -5.4,14 -6.2,21', gota, 1.7) + l('M10.4,-8 C8.4,-11.2 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,8 -5.4,14 -6.2,21', C.ver, 0.7, 'stroke-dasharray=".1 1.7"') +
    c(-6.4, 7.6, 1, C.gold, 0.4) + p('M-8.8,11.4 Q-6.4,7 -4,11.4Z', C.gold, 0.6) + l('M-8.4,12.4 v.6 M-6.4,12.4 v1 M-4.4,12.4 v.6', '#fff', 0.9) + c(6.6, 4.2, 0.8, C.gold, 0.3) +
    p('M-6,-15.6 q4,-4.6 8,-2.4 q1.6,.8 1.4,2 q3,-1.8 6,.6 q1.6,2 .6,4 q-3,1.6 -6,-.8 q-1.6,-1.6 -1.6,-2.6 q-1,2.6 -3.4,3 q-4,.6 -5,-3.8Z', '#2b1a3a', 0.9) + l('M-4,-15.4 q2.4,-2.4 4.4,-1.6 M5,-14.4 q1.6,-1 3,.2', '#b98be0', 0.8);
  const aunty = (o) => head(s, { x: 66, y: 56.5, s: 1.26, dir: 1, light: -1, skin: SKIN.wheat, fem: true, eyes: 'open', gaze: [0.9, 0.1], brow: 0.4, mouth: 'lipgrin', hair: auntyHair, over: scarf, w: 2, ...o });
  const cuff = (i) => `M${93.9 + i * 0.94},${93.4 - i * 2.09} q4,3.6 9.6,3.6`;
  // her arm is already full of bangles, and she wants one more
  let arm = limb([[82, 93], [91, 114], [98, 98]], 13, C.cob, { shade: C.cobD, hi: '#7fb0ff' }) + limb([[96.6, 100], [105.5, 80]], 8.4, SKIN.wheat[0], { cap: 'butt', shade: SKIN.wheat[1], hi: SKIN.wheat[2] }) + l('M91.6,96.4 L103.4,101.6', C.gold, 2.4) + l('M91.6,96.4 L103.4,101.6', C.ver, 0.8, 'stroke-dasharray=".1 1.8"');
  arm += range(7, (i) => { return l(cuff(i), INK, 2.9) + l(cuff(i), GLASS[(i * 2 + 1) % 10], 1.9); }) + l(range(7, (i) => `M${95.2 + i * 0.94},${94.2 - i * 2.09} l1.4,.8`), '#fff', 0.7) + l('M80,96 q4,6 4,12 M88,112 q4,-1 6,-5 M90,108 q2,-1 3,-4', C.cobD, 1.1) + l('M83,95 q2,6 5,9', '#7fb0ff', 0.7);
  arm += at(105.8, 79.4, 1.18, -38, hand('point', SKIN.wheat, 1.3)) + l('M108.6,72.8 l1.6,1.4', C.gold, 1.4);

  // ---- a small girl looking through two bangles
  const kid = s.form('M40,122 C44,117 58,117 62,122 L68,184 L34,184Z', C.gold, [p('M54,118 L62,184 L74,184 L64,118Z', C.marD, 0, INK, 'opacity=".5"'), range(6, (i) => c(40 + i * 5, 128 + (i % 2) * 5, 1.1, C.ver))], 2) +
    at(51, 112, 0.78, 0, p('M-9,-6 C-16,-10 -18,-2 -15,6 Q-12,8 -10,2Z M9,-8 C16,-13 20,-5 17,3 Q14,6 11,0Z', '#2a1712', 1.6), e(-10, -5, 2, 2, C.ver, 0.9), e(10.4, -7, 2, 2, C.ver, 0.9), head(s, { x: 0, y: 0, skin: SKIN.wheat, eyes: 'wide', gaze: [0.6, -0.5], mouth: 'grin', hair: 'fringe', hairC: '#2a1712', w: 1.8, face: '' })) +
    range(2, (i) => e(50 + i * 7.6, 111.4 - i * 0.6, 3.8, 4.2, 'none', 2.6) + e(50 + i * 7.6, 111.4 - i * 0.6, 3.8, 4.2, 'none', 1.5, i ? C.ver : C.par)) +
    limb([[43, 126], [36.6, 122], [42, 116.6]], 4.6, C.gold, { ink: 1.3, shade: C.marD }) + limb([[61, 126], [69, 121.6], [65.4, 116]], 4.6, C.gold, { ink: 1.3, shade: C.marD }) + at(42, 116, 0.62, -50, hand('grip', SKIN.wheat, 1.8)) + at(65.6, 115.4, [-0.62, 0.62], 60, hand('grip', SKIN.wheat, 1.8));

  const calm = { eyes: 'open', gaze: [0.9, 0.1], brow: 1.6, mouth: 'grin' };
  const sweat = p('M160.6,38 q3,4 0,6 q-3,-2 0,-6Z', '#8fd6ff', 0.7);
  const reach = [armR, at(180, 72, 1.1, -62, hand('grip', SKIN.tan, 1.3))];
  const behind = [sky, clouds, far, left, wires, shop, hang], close = [back, torso, neck, drape];
  if (still)
    return s.out([behind, body, rumaal, armL, small, at(116.6, 82, 1, 6, hand('grip', SKIN.tan, 1.3)), sellerHead(calm), sweat, bigTower, lidTop, reach, third, counter, cat, pole, roof, lamp, close, aunty({}), kid, arm]);

  // ---- the joke: he pulls one bangle out of the middle, the tower comes down on him, and she asks for another colour
  const half = (k, col, gota) => s.sym(`half${k}${col}`, () => { const d = `M-17,0 a17,6 0 0 ${k} 34,0`; return l(d, INK, 4.4) + l(d, col, 3) + (gota ? l(d, C.gold, 1.2, 'stroke-dasharray=".1 2.1"') : k ? '' : l('M-14,3.4 Q-10,5.4 -5,5.8', '#fff', 0.9)); });
  const worn = [...range7(7, (i) => [143 + (i % 2) * 1.6 - 0.8, 86 - i * 2.8]), ...range7(6, (i) => [142 + i * 0.9, 36 - i * 2.8])];
  const wear = (k, from, to) => worn.slice(from, to).map(([x, y], i) => { const n = i + from, gota = n % 4 === 3; return g(`class="drop" style="animation-delay:${f1(1.45 + n * 0.05)}s"`, s.use(half(k, gota ? '#c81e5a' : GLASS[(n * 3) % 10], gota), x, y)); });
  const dangle = (x, y, col, d) => g(`class="drop" style="animation-delay:${d}s"`, e(x, y, 4.6, 6.4, 'none', 3.4), e(x, y, 4.6, 6.4, 'none', 2.1, col), l(`M${x - 4},${y - 2} q1,-2.6 2.6,-3.4`, '#fff', 0.8));
  const bubble = p('M93,64 L99,49 C88,47 84,38 87,29 C90,18 104,13 118,15 C133,16 141,25 139,35 C137,46 124,51 108,50.4 Z', '#fffaf0', 2.4) + p('M98,44 C108,49 128,47 134,38 C133,46 122,49.6 108,49 Q102,49 98,44Z', '#e2c79a') +
    e(105, 33, 9.6, 10.4, 'none', 6) + e(105, 33, 9.6, 10.4, 'none', 3.6, C.teal) + e(105, 33, 9.6, 10.4, 'none', 1.4, C.gold, 0, 'stroke-dasharray=".1 3"') + l('M98,27 q2,-3 5,-3.6', '#fff', 1.4) +
    l('M121,27 q.6,-5 5,-4.6 q5,.8 4,5.4 q-.8,2.6 -3.6,3.8 q-1.4,1 -1.4,3.6 M125,39.6 v.2', INK, 4.6) + l('M121,27 q.6,-5 5,-4.6 q5,.8 4,5.4 q-.8,2.6 -3.6,3.8 q-1.4,1 -1.4,3.6 M125,39.6 v.2', C.ver, 2.4);
  const cat2 = g('class="wake"', dots([[141.2, 98], [145.8, 98]], 4.4, '#fffaf0', 0.6), dots([[141.4, 98.2], [146, 98.2]], 1.9, INK), e(142.6, 103, 8.6, 2.6, 'none', 3.2), e(142.6, 103, 8.6, 2.6, 'none', 2, C.rani), l('M136,104.4 q2,1 4,1.1', '#fff', 0.7));
  const say = at(5.8, 7.6, 0.86, 0, bubble);
  const mv = (cls, ...kids) => g(`class="${cls}"`, kids);
  return s.out([behind, body, rumaal, armL, small, at(116.6, 82, 1, 6, hand('grip', SKIN.tan, 1.3)),
    mv('nod', wear(1, 7, 13), wear(1, 0, 7), mv('off', sellerHead(calm)), mv('on', sellerHead({ eyes: 'wide', gaze: [-0.3, 0.2], brow: 2.6, mouth: 'flat' })), sweat, wear(0, 0, 7), wear(0, 7, 13), dangle(125.6, 62.6, C.par, 1.95), dangle(154.6, 62.6, C.mar, 2.05), l('M126,56.4 q-2.4,.6 -1.4,-3', '#2a1712', 1.6)),
    mv('sway', bigTower), mv('pull', s.use(ring(s, 34), 187, 105 - pulled * 2.75, `color="${GLASS[3]}"`), reach), third, counter, cat, cat2, pole, roof, lamp, close, aunty({}), mv('hop', kid), mv('ask', arm), mv('pop', say)],
    `.fall{animation:fall .8s ease-in both;transform-box:fill-box;transform-origin:center}
    @keyframes fall{0%{transform:none}25%{transform:translate(calc(var(--x)*.3),var(--u)) rotate(calc(var(--t)*.3))}100%{transform:translate(var(--x),var(--y)) rotate(var(--t))}}
    .drop{animation:drop .3s ease-in both}
    @keyframes drop{0%{transform:translateY(-130px)}70%{transform:none}84%{transform:translateY(-3px)}100%{transform:none}}
    .sway{transform-origin:195px 108px;animation:sway .6s .65s ease-in-out both}
    @keyframes sway{0%{transform:none}30%{transform:rotate(3deg)}60%{transform:rotate(-5deg)}100%{transform:rotate(4deg)}}
    .pull{animation:pull .3s .45s cubic-bezier(.3,1.6,.6,1) both}
    @keyframes pull{0%{transform:none}100%{transform:translateX(-9px)}}
    .off{animation:off .01s .75s both}@keyframes off{to{opacity:0}}
    .on{animation:on .01s .75s both}@keyframes on{from{opacity:0}}
    .nod{animation:nod .16s 1.6s 5 ease-in-out both}@keyframes nod{50%{transform:translateY(1.8px)}}
    .wake{animation:on .01s 1.75s both}
    .hop{animation:hop .28s 1.7s 3 ease-out both}@keyframes hop{50%{transform:translateY(-4px)}}
    .ask{transform-origin:91px 112px;animation:ask .22s .02s 2 ease-in-out both,ask .22s 2.25s 2 ease-in-out both}@keyframes ask{50%{transform:rotate(5deg)}}
    .pop{transform-origin:93px 64px;animation:pop .35s 2.15s cubic-bezier(.3,1.7,.5,1) both}@keyframes pop{from{transform:scale(0)}}`);
}
const range7 = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
