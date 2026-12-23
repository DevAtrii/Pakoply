import { C, HAIR, INK, MOVES, SKIN, act, at, bird, c, dots, e, flower, hand, jaali, l, later, limb, p, r, range, rng, until } from '../kit-a.mjs';
import { HATS, drops, figure, puff, shades, sparkle, scarf } from './parts.mjs';

// ---------- Defence: a very big car, a very white house, and a very asleep guard ----------
export default function defence(s, joke) {
  const rand = rng(90);
  let back = r(0, 0, 240, 130, s.lin([[0, '#6a5fc8'], [0.45, '#c79be0'], [0.8, '#ffd0d8'], [1, '#ffe6c8']])) + puff(10, 22, 0.9, '#f3d8f0', '#c79bd8') + puff(186, 20, 1, '#f3d8f0', '#c79bd8') + c(206, 40, 4, '#fff') + bird(166, 12, 0.6, '#4a3f8a') + bird(174, 9, 0.5, '#4a3f8a');
  // ---- the house: columns nobody asked for
  const W = '#fffdfa', S = '#c4bfe0';
  back += r(42, 30, 156, 100, W, 2) + p('M36,26 H204 L198,34 H42Z', W, 1.8) + r(78, 12, 84, 18, W, 1.8) + p('M72,10 H168 L163,16 H77Z', C.gold, 1.6) + r(170, 34, 28, 96, S, 0, 0, INK, 'opacity=".5"');
  const glassy = (x, y, w, h) => r(x, y, w, h, '#ffdf9a', 1.6) + p(`M${x},${y + h * 0.5} L${x + w * 0.6},${y} H${x + w} V${y + h * 0.3} L${x + w * 0.3},${y + h} H${x}Z`, '#8fd8f0') + r(x, y, w, h, 'none', 1.6) + l(`M${x + w / 2},${y} v${h} M${x},${y + h * 0.4} h${w}`, INK, 1);
  back += glassy(50, 40, 24, 20) + glassy(166, 40, 24, 20) + glassy(50, 72, 24, 34) + glassy(166, 72, 24, 34) + r(84, 15.6, 72, 11, '#3a2f6a', 1.2) + l(range(8, (i) => `M${90 + i * 8.6},16 v10`), '#8f86c8', 1);
  // a framed portrait hangs inside: remember this face
  back += at(62, 86, 1, 0, r(-7, -9, 14, 17, C.gold, 1.4), r(-5, -7, 10, 13, C.verD, 0.8), p('M-4,5 C-5,0 -4,-4 -4,-6 L-2,-3.6 H2 L4,-6 C4,-4 5,0 4,5Z', '#fff', 0.8), l('M-3.4,-1.4 h6.8', INK, 1.8));
  // balcony, and the lady of the house
  const begum = (o) => figure(s, { x: 120, y: 37, s: 0.4, dir: -1, light: 1, skin: SKIN.wheat, fem: true, top: C.par, legs: false, hem: 50, w: 2.4, collar: '', neck: l('M-7,17 Q0,26 7,17', '#fff', 2.6, 'stroke-dasharray=".1 3"'), far: { at: [[22, 34], [24, 14]], hand: 'open', turn: -80, cuff: C.gold }, face: { ...scarf(C.rani, C.raniD), mouth: 'lips', face: shades('#3a1f5a'), ...o } });
  const balcony = p('M80,54 H160 V58 H80Z', W, 1.8) + r(84, 44, 72, 10, jaali(s, C.gold, '#efe6ff', 5), 1.6) + l('M82,43.6 H158', INK, 4) + l('M82,43.6 H158', C.gold, 2);
  back += r(98, 32, 44, 22, '#3a2f6a', 1.4) + p('M98,32 h9 q2,12 -4,22 h-5Z M142,32 h-9 q-2,12 4,22 h5Z', C.rani, 1.1);
  const column = (x) => r(x - 4.4, 58, 8.8, 72, W, 1.8) + r(x + 0.6, 59, 3.4, 70, S) + l(`M${x - 2},62 V126`, '#e6e2f4', 1) + p(`M${x - 7},58 h14 l-2,5 h-10Z M${x - 7},130 h14 l-2,-5 h-10Z`, C.gold, 1.4);
  const door = r(98, 62, 44, 68, '#5b2c14', 1.8) + p('M101,65 h17 v60 h-17Z M122,65 h17 v60 h-17Z', C.wood, 1) + dots(Array.from({ length: 12 }, (_, i) => [104.6 + (i % 2) * 10 + (i > 5 ? 21 : 0), 72 + (Math.floor(i / 2) % 3) * 20]), 3, C.gold, 0.6);
  // satellite dishes and the generator that is bigger than some houses
  back += l('M176,26 v-8 M188,26 v-6', INK, 1.6) + e(174, 15, 7, 5, '#e8ecf8', 1.4, INK, -30) + e(187, 17, 5.4, 4, '#e8ecf8', 1.4, INK, -30) + r(52, 14, 14, 12, '#5fa9e0', 1.4, 3) + l('M53,18 h12 M53,22 h12', '#2f6fb0', 0.9);

  // ---- hedge, bougainvillea, drive
  const bloom = (x, y, k) => at(x, y, k, 0, s.form('M-22,20 C-30,8 -24,-8 -12,-12 C-10,-24 10,-26 14,-14 C26,-14 30,4 22,18 C14,28 -14,28 -22,20Z', '#2f8f5a', [dots(Array.from({ length: 46 }, () => [rand() * 52 - 26, rand() * 48 - 24]), 6, C.raniD), dots(Array.from({ length: 46 }, () => [rand() * 52 - 26, rand() * 48 - 24]), 5, '#ff5fae'), dots(Array.from({ length: 24 }, () => [rand() * 52 - 26, rand() * 44 - 24]), 1.6, '#fff0b0')], 2.4));
  let ground = p('M-2,104 H42 V132 H-2Z M198,104 H242 V132 H198Z', '#3fa35a', 1.6) + l('M4,110 q3,-3 6,0 M16,114 q3,-3 6,0 M28,109 q3,-3 6,0 M8,121 q3,-3 6,0 M204,110 q3,-3 6,0 M218,114 q3,-3 6,0 M230,109 q3,-3 6,0', '#9be07a', 1.4) + bloom(18, 92, 1.15) + bloom(222, 88, 1.25);
  ground += r(-2, 126, 244, 56, s.lin([[0, '#b8a8d8'], [1, '#6f5fa8']])) + l('M-2,126.6 H242', INK, 1.8) + l(range(9, (i) => `M${120 + (i - 4) * 28},127 L${120 + (i - 4) * 62},182`) + 'M-2,136 H242 M-2,150 H242 M-2,167 H242', '#54468f', 1) + l('M18,142 h20 M190,158 h26 M60,172 h18', '#e8defa', 2);

  // ---- the car
  const chrome = s.lin([[0, '#ffffff'], [0.45, '#aeb8d0'], [0.55, '#6f7a98'], [1, '#e8ecf8']]);
  const black = '#262238';
  const wheels = r(80, 112, 19, 21, '#14101f', 2.6, 4) + r(141, 112, 19, 21, '#14101f', 2.6, 4) + l('M84,117 h11 M84,122 h11 M84,127 h11 M145,117 h11 M145,122 h11 M145,127 h11', '#4a4268', 1.6);
  const cabin = s.form('M86,84 L95,58 Q97,54 102,54 H138 Q143,54 145,58 L154,84Z', black, '', 3.2) + s.form('M92,81 L99,60 Q100,58 103,58 H137 Q140,58 141,60 L148,81Z', '#7fc8e8', [p('M92,81 H148 L146,74 H94Z', '#2a4a7a', 0, INK, 'opacity=".6"')], 1.8);
  const driver = (o) => figure(s, { x: 130, y: 70, s: 0.42, dir: -1, light: 1, skin: SKIN.brown, top: '#ffffff', legs: false, hem: 26, w: 2.2, face: { mo: 'thick', mouth: 'flat', eyes: 'half', gaze: [0.4, 0.6], hair: (h) => HAIR.side(h) + p('M-11,-5 L-12,-14 Q0,-22 13,-14 L11.6,-5Z', '#fff', 2) + p('M-11,-6 H11.6 L18,-2 Q4,-6 -11,-2.6Z', INK, 1.4) + c(2, -12, 2.4, C.gold, 0.9), ...o } });
  // blue eyes on the back seat, hard to see
  const boss = at(108, 72, 1, 0, p('M-6,8 C-8,0 -6,-6 -6,-10 L-3,-7 H3 L6,-10 C6,-6 8,0 6,8Z', '#1a1630', 0), dots([[-2.6, -2], [2.6, -2]], 2.6, '#8ff0ff'), dots([[-2.6, -2], [2.6, -2]], 1, INK));
  const sheen = p('M96,78 L103,59 H110 L102,81 H95Z M116,59 h4 L112,81 h-4Z', '#fff', 0, INK, 'opacity=".55"') + l('M98,81 Q112,74 124,80 M124,81 Q136,74 146,79', INK, 2);
  const mirror = (d) => at(120, 0, [d, 1], 0, l('M33,80 L40,77', INK, 4), p('M39,70 H50 Q53,70 53,74 L52,82 Q46,84 40,82Z', black, 2.4), p('M42,73 H49 L48.4,79 H42.6Z', '#8fd8f0', 1));
  const nose = s.form('M80,84 Q82,80 88,80 H152 Q158,80 160,84 L166,96 V118 Q166,122 162,122 H78 Q74,122 74,118 V96Z', black, [p('M140,78 H170 V124 H146Z', '#0f0c1c', 0, INK, 'opacity=".6"'), l('M86,84 H154', '#6a5fa8', 1.8), p('M78,88 L104,84 L102,87 L78,92Z', '#5a5088')], 3.6) +
    p('M97,90 H143 L139,113 H101Z', chrome, 2.4) + l(range(7, (i) => `M${104.4 + i * 5.2},93 V110`), INK, 3) + c(120, 101, 5.4, chrome, 1.8) + at(120, 101.4, 1, 0, dots([[-2, -2.4], [0, -3.2], [2, -2.4]], 1.6, C.ver), e(0, 0.6, 2, 1.7, C.ver)) +
    [[1, 0], [-1, 0]].map(([d]) => at(120, 0, [d, 1], 0, c(35, 97, 15, s.glow('#fff3b0')), p('M27,91 H44 L45,101 Q36,105 28,101Z', '#fffbe0', 2.2), c(33, 96.6, 3.6, '#fff', 1.2), c(40.4, 96.6, 3, '#ffe27a', 1.2), p('M29,108 H44 V113 H29Z', C.mar, 1.4))).join('') +
    p('M72,114 H168 Q170,118 168,122 H72 Q70,118 72,114Z', chrome, 2.6) + r(107, 113.4, 26, 9.4, C.gold, 1.8, 1.4) + [111, 120, 129].map((x) => at(x, 118.6, 0.66, 0, dots([[-2.4, -2], [0, -3.2], [2.4, -2]], 1.8, INK), e(0, 1, 2.4, 1.9, INK))).join('');
  const roofLamps = r(100, 49, 40, 5, '#4a4268', 1.8, 1.4) + dots([[105, 51.5], [115, 51.5], [125, 51.5], [135, 51.5]], 4, '#fffbe0', 0.9);
  const car = (d) => [wheels, cabin, driver(d), boss, sheen, roofLamps, mirror(1), mirror(-1), nose];

  // ---- the guard: asleep, but in uniform
  const uniform = '#4a7ad8', uniD = '#24407f';
  const kit = { skin: SKIN.brown, top: uniform, shade: uniD, w: 2.8, hem: 56, collar: uniD, inside: l('M0,24 V56', uniD, 1.4) + dots([[0, 30], [0, 38]], 2, C.gold) + p('M7,30 h9 v9 h-9Z M-16,30 h9 v9 h-9Z', '#6f9af0', 1), front: l('M-18,47 H18', INK, 7) + l('M-18,47 H18', C.woodD, 4.6) + r(-4, 43.6, 8, 7, C.gold, 1.4, 1) + l('M-15,22 L-10,30 M15,22 L10,30', C.ver, 3) };
  const beret = (h) => HAIR.side(h) + p('M-10,-4.6 C-15,-12 -8,-20 3,-20 C13,-20 16,-14 14,-9 C12,-6 10,-7 10.4,-4.8 Q0,-9.6 -10,-4.6Z', C.ver, 1.8) + l('M-10,-5.4 Q0,-10.4 10.4,-5.6', INK, 2) + c(5, -12.6, 2.6, C.gold, 1);
  const chair = p('M36,82 H40 V132 H36Z M66,106 H70 V132 H66Z', C.woodL, 1.8) + p('M37,84 Q34,96 38,108 H68 V113 H36Z', C.gold, 2) + l('M42,113 V131 M62,113 V131', INK, 3);
  const asleep = figure(s, { x: 52, y: 73, s: 0.7, dir: 1, light: 1, ...kit, legs: false, tilt: -6, far: { at: [[20, 44], [6, 50]], hand: 'grip', turn: 180 }, near: { at: [[-22, 44], [-2, 52]], hand: 'grip', turn: 10 }, face: { mo: 'curl', hairC: '#3a3038', mouth: 'o', eyes: 'shut', tilt: -16, hair: beret } }) + limb([[50, 110], [70, 108], [74, 126]], 9.4, uniD, { ink: 2 }) + limb([[46, 111], [62, 111], [64, 127]], 9.4, '#3a5fb8', { ink: 2 }) + at(74, 129, 0.9, 0, p('M-5,-3 H4 Q11,-2 10.6,3 H-5Z', '#6a3a1c', 1.8)) + at(64, 131, 0.9, 0, p('M-5,-3 H4 Q11,-2 10.6,3 H-5Z', '#6a3a1c', 1.8));
  const snore = c(68, 78, 6.4, '#dff6ff', 1.5, INK, 'opacity=".9"') + e(66, 75.6, 1.8, 1.2, '#fff') + l('M78,64 h7 l-7,7 h7 M88,52 h5 l-5,5 h5', INK, 3.6) + l('M78,64 h7 l-7,7 h7 M88,52 h5 l-5,5 h5', '#fff', 1.7);
  // two sparrows live on his hat
  const nest = at(40, 58, 0.8, 0, p('M-5,-2 C-4,-6 1,-7 3,-7 C6,-8 7,-5 6,-4 C5,0 -1,2 -5,-2 L-9,-3Z', '#c98a4f', 1.4), p('M6.4,-5.6 l2.6,.8 l-2.6,.8Z', C.mar, 0.5), c(4.4, -5.4, 0.8, INK));

  // ---- the gardener, watering plastic flowers
  const pot = at(208, 132, 1, 0, p('M-9,-13 H9 L7,1 H-7Z', C.ver, 2.2), l('M-8.4,-9 H8.4', C.gold, 2), l('M0,-13 V-22 M-4,-13 L-7,-20 M4,-13 L7,-20', '#1f8a50', 2), s.put(flower(s, C.gold, C.ver, C.ver), 0, -25, 0.6), s.put(flower(s, C.rani, C.cream), -8, -21, 0.5), s.put(flower(s, '#8a4be0', C.gold), 8, -21, 0.5), p('M9,-19 l8,3 l-1,5 l-8,-3Z', C.cream, 1), l('M10.6,-15.6 l4,1.4', C.ver, 0.9));
  const gardener = (o, more) => figure(s, { x: 187, y: 73, s: 0.56, dir: 1, light: -1, skin: SKIN.tan, top: C.mar, shade: C.marD, bottom: C.cream, w: 2.7, hem: 72, far: { at: [[22, 40], [26, 54]], hand: 'grip', turn: 60, hold: at(5, 0, 1, -20, l('M-6,0 H8', INK, 5), l('M-6,0 H8', C.gold, 2.6)) }, near: { at: [[-24, 42], [-14, 56]], hand: 'grip' }, ...more, face: { mo: 'thick', hairC: '#d8d4de', hair: HATS.turban(C.par, null), mouth: 'smile', eyes: 'open', gaze: [0.6, 0.8], ...o } });
  const water = l('M206,108 Q214,108 213,118 M206,107 Q210,108 208,117 M206,108 Q217,106 218,116', INK, 2.6) + l('M206,108 Q214,108 213,118 M206,107 Q210,108 208,117 M206,108 Q217,106 218,116', '#8fe0ff', 1.4);
  const hose = l('M170,133 C178,126 186,140 194,133 C200,128 196,114 202,108', INK, 4.4) + l('M170,133 C178,126 186,140 194,133 C200,128 196,114 202,108', C.par, 2.2);

  const house = [back, begum({}), balcony, door, column(88), column(152), column(46), column(194), ground];
  if (!joke) return s.out([house, car({}), chair, asleep, snore, nest, gardener({}), hose, pot, water]);

  // ---- the joke: everybody up, the owner of the house has come home
  const salute = { at: [[24, 20], [9, -8]], hand: 'open', turn: 196, short: 0.75 };
  const stiff = figure(s, { x: 52, y: 58, s: 0.7, dir: 1, light: 1, ...kit, bottom: '#3a5fb8', shoes: INK, far: salute, near: { at: [[-22, 42], [-18, 60]], hand: 'grip', turn: 90 }, face: { mo: 'curl', hairC: '#3a3038', mouth: 'flat', eyes: 'wide', gaze: [0.8, 0.2], brow: 2, hair: beret } });
  const carpet = p('M96,130 H144 L164,182 H76Z', C.ver, 2.4) + p('M100,130 H104 L88,182 H82Z M140,130 H136 L152,182 H158Z', C.gold);
  const tail = l('M137,124 C152,122 154,106 146,100', INK, 11) + l('M137,124 C152,122 154,106 146,100', '#fff', 7);
  const cat = at(120, 0, 1, 0, at(-120, 0, 1, 0, tail), s.form('M-15,133 C-20,116 -16,100 -9,95 H9 C16,100 20,116 15,133 Q0,137 -15,133Z', '#ffffff', [p('M4,92 C14,104 12,122 8,137 H24 V92Z', '#b8b4d8', 0, INK, 'opacity=".75"'), l('M-10,112 l3,5 M-6,118 l3,5 M-12,122 l3,4', '#c4bfe0', 1.4)], 3) + p('M-10,134 Q-12,124 -5,124 Q1,124 0,134Z M0,134 Q-1,124 5,124 Q12,124 10,134Z', '#fff', 2.2) + l('M-7,130 v3 M-3.6,130 v3 M4,130 v3 M7.4,130 v3', INK, 1),
    l('M-12,97 Q0,113 12,97', INK, 6.6) + l('M-12,97 Q0,113 12,97', C.gold, 4.4, 'stroke-dasharray=".1 4.2"') + at(0, 110, 1, 0, c(0, 0, 5, C.gold, 1.8), dots([[-1.8, -1.4], [0, -2.4], [1.8, -1.4]], 1.4, INK), e(0, 0.8, 1.7, 1.3, INK)),
    s.form('M-20,84 C-22,74 -20,64 -19,56 L-10,64 Q0,60 10,64 L19,56 C20,64 22,74 20,84 C18,98 8,102 0,102 C-8,102 -18,98 -20,84Z', '#ffffff', [p('M6,56 C16,72 12,92 2,104 H26 V56Z', '#b8b4d8', 0, INK, 'opacity=".6"'), p('M-17,60 L-15,68 L-11,65.4Z M17,60 L15,68 L11,65.4Z', '#ff9cb8')], 3) + p('M-19,72 H19 L17.6,79 Q15,87 8,86 Q3,85 1.4,78 H-1.4 Q-3,85 -8,86 Q-15,87 -17.6,79Z', INK, 1.4) + l('M-14,75 l5,7 M-10,75 l4,6 M5,75 l5,7', '#a99ad0', 1.6) + p('M-2.4,88 H2.4 L0,91Z', '#ff7a9a', 1) + l('M0,91 q-1.6,4 -6,3 M0,91 q1.6,4 7,1.6', INK, 1.5) + l('M-12,89 l-13,-2 M-12,92 l-12,2 M12,89 l13,-2 M12,92 l12,2', INK, 1));
  const splash = l('M194,96 C190,84 188,72 192,62', INK, 5) + l('M194,96 C190,84 188,72 192,62', '#8fe0ff', 3) + drops([[180, 56, 1.3], [200, 58, 1.3], [174, 66, 1.1], [207, 68, 1.2], [190, 50, 1.2]]);
  const gSalute = { far: { at: [[24, 20], [9, -8]], hand: 'open', turn: 196, short: 0.75 }, near: { at: [[-24, 44], [6, 60]], hand: 'grip', turn: -60, hold: at(5, 0, 1, -30, l('M-6,0 H8', INK, 5), l('M-6,0 H8', C.gold, 2.6)) } };
  const shine = sparkle(94, 70, 1.3) + sparkle(148, 66, 1) + sparkle(152, 92, 1.2) + sparkle(88, 98, 0.9);
  const horn = l('M66,92 l-9,-4 M66,98 l-10,0 M66,104 l-9,4 M174,92 l9,-4 M174,98 l10,0 M174,104 l9,4', '#fff', 3);
  return s.out([house, act('honk', car({})), act('horn', horn), until(0.5, chair, asleep, snore, nest), later(0.5, act('jump', stiff)), until(1.7, gardener({}), water), later(1.7, act('jump2', gardener({ mouth: 'flat', eyes: 'shut', brow: 2 }, gSalute))), hose, pot, act('carpet', carpet), later(1.3, act('strut', cat)), later(1.75, act('splash', splash)), later(2, act('glint', shine))], `${MOVES}
    .honk{transform-origin:120px 130px;animation:honk .16s .2s 2 ease-in-out both}@keyframes honk{50%{transform:scale(1.02,1.03)}}
    .horn{animation:horn .5s .2s both}@keyframes horn{0%{opacity:0}30%{opacity:1}70%{opacity:1}100%{opacity:0}}
    .jump{transform-origin:52px 131px;animation:jump .4s .5s ease-out both}@keyframes jump{0%{transform:translateY(14px) scale(1.1,.8)}45%{transform:translateY(-14px) scale(.95,1.08)}100%{transform:none}}
    .jump2{transform-origin:187px 131px;animation:jump .4s 1.7s ease-out both}
    .carpet{transform-origin:120px 130px;animation:carpet .5s .85s ease-out both}@keyframes carpet{from{transform:scale(1,0)}}
    .strut{transform-origin:120px 133px;animation:strut .7s 1.3s ease-out both}@keyframes strut{0%{transform:translateY(-16px) scale(.2)}70%{transform:translateY(0) scale(1.06)}100%{transform:none}}
    .splash{transform-origin:192px 96px;animation:splash .35s 1.75s ease-out both}@keyframes splash{from{transform:scale(1,.1)}}
    .glint{animation:glint .3s 2s both}@keyframes glint{from{opacity:0}}`);
}
