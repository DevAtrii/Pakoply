import { C, INK, MOVES, SKIN, act, at, c, dark, dots, e, flower, hand, l, later, limb, p, person, r, range, rng, until } from '../kit-a.mjs';
import { HATS, drops, figure, glasses, scarf } from './parts.mjs';

// ---------- Packages Mall: grandfather meets his first escalator ----------
export default function mall(s, joke) {
  const rand = rng(61);
  // the stairs climb from bottom left to top right; y on the step line at any x
  const step = (x) => 126 - (x - 30) * 0.44, rail = (x) => step(x) - 24;
  let back = r(0, 0, 240, 134, s.lin([[0, '#c8f3fb'], [1, '#f4fdff']])) + p('M40,0 L104,0 L90,24 L58,24Z M112,0 H172 L160,24 H100Z M180,0 H236 L226,24 H170Z', '#8fdcf2', 1.2, '#5fa9c8') + l('M0,24 H240 M72,0 L74,24 M142,0 L130,24 M208,0 L198,24 M48,12 H98 M106,12 H166 M175,12 H231', '#5fa9c8', 1) + p('M46,0 L64,0 L58,24 L52,24Z M120,0 L138,0 L124,24 H110Z', '#fff', 0, INK, 'opacity=".55"');
  // upper floor: shops, railing, people looking down
  const shop = (x, y, w, h, col, sign, goods) => r(x, y, w, h, '#fff6da', 1.4) + r(x, y, w, h, s.lin([[0, '#fffdf0'], [1, '#ffd98a']])) + goods + r(x - 1, y - 9, w + 2, 9, col, 1.4) + sign + l(`M${x + w / 2},${y} v${h}`, '#8fb8c8', 0.9) + r(x, y, w, h, 'none', 1.6) + l(`M${x + 3},${y + 4} l${h * 0.3},${h * 0.3} M${x + 3},${y + 9} l${h * 0.15},${h * 0.15}`, '#fff', 1.6);
  const bag = (x, y, k, col, b = C.cream) => at(x, y, k, 0, l('M-3,-9 q0,-5 3,-5 q3,0 3,5', INK, 1.2), p('M-6,-9 H6 L7,3 H-7Z', col, 1.3), p('M2,-9 H6 L7,3 H3Z', dark(col, 0.3)), c(-1, -3, 2, b));
  const dummy = (x, y, a, b) => at(x, y, 1, 0, p('M-4,-15 Q0,-13 4,-15 L6,-11 L4,-9 L6,0 H-6 L-4,-9 L-6,-11Z', a, 0.9), l('M-5,-2 H5', b, 1.2), e(0, -18, 1.9, 2.5, '#f3d8b8', 0.8), l('M0,0 v5', INK, 0.9));
  back += shop(4, 40, 38, 26, C.rani, at(23, 35.6, 0.5, 0, p('M-8,3 Q-2,-6 8,3Z', C.cream, 1.6)), dummy(13, 61, C.par, C.gold) + dummy(33, 61, C.cob, C.cream)) + shop(48, 40, 38, 26, C.par, at(67, 35.6, 0.5, 0, c(0, 0, 5, C.gold, 1.6) + l('M0,-3 V0 H3', INK, 1.6)), range(6, (i) => c(54 + (i % 3) * 13, 50 + Math.floor(i / 3) * 11, 3.6, [C.gold, C.ver, C.cob][i % 3], 0.9) + l(`M${54 + (i % 3) * 13},${48 + Math.floor(i / 3) * 11} v2.4 h1.8`, '#fff', 0.8)));
  back += r(-2, 66, 100, 5, '#ffffff', 1.6) + r(-2, 71, 100, 4, '#5fc8d8', 1.2) + l('M-2,54 H96', INK, 3) + l('M-2,54 H96', C.gold, 1.4) + r(-2, 55, 98, 11, '#bff0f8', 0, 0, INK, 'opacity=".5"') + l(range(9, (i) => `M${4 + i * 11.4},54 v12`), '#7ab8c8', 1.2);
  // a goat on the first floor. Nobody has asked.
  back += at(66, 66, 0.62, 0, p('M-9,0 V-14 Q-9,-20 -2,-20 H4 Q9,-19 9,-12 V0Z', '#f6ead2', 1.8), p('M-6,-24 q-5,-5 -4,-9 q4,3 6,7 M3,-25 q0,-6 4,-8 q1,5 -1,9', C.woodL, 1.4), p('M-7,-24 L-13,-21 Q-10,-18 -7,-20 L-4,-15 Q-1,-12 2,-12 Q7,-12 7,-17 L8,-20 Q12,-19 13,-22 L7,-24 Q1,-27 -7,-24Z', '#fdf3dc', 1.8), dots([[-1, -20], [4.6, -20]], 1.9, INK), l('M.6,-15.4 q1.6,1 3,0', INK, 1), at(11, -4, 0.8, 0, l('M-3,-9 q0,-5 3,-5 q3,0 3,5', INK, 1.6), p('M-6,-9 H6 L7,3 H-7Z', C.ver, 1.6)));
  back += person({ x: 16, y: 65, s: 0.4, dir: 1, top: C.mar, fem: true, head: { hair: 'braid' } });
  // ground floor shops behind the stairs, hanging lamps
  back += shop(4, 84, 34, 44, C.mar, at(21, 79.6, 0.5, 0, p('M-5,4 L-6,-4 H6 L5,4Z', C.cream, 1.6) + l('M6,-3 q5,2 -.6,5', C.cream, 1.8)), range(4, (i) => r(8 + (i % 2) * 14, 92 + Math.floor(i / 2) * 15, 11, 9, [C.teal, C.rani, C.gold, C.par][i], 1))) + shop(166, 78, 40, 50, C.cob, at(186, 73.6, 0.5, 0, p('M-9,3 L-2,-1 L0,-5 L2,-1 L9,3 L2,2 L0,5 L-2,2Z', C.gold, 1.4)), dummy(176, 112, C.rani, C.gold) + dummy(196, 112, C.ver, C.gold)) + shop(212, 78, 32, 50, C.ver, at(228, 73.6, 0.5, 0, c(0, 0, 5, C.cream, 1.4)), bag(222, 100, 1, C.par) + bag(236, 100, 1, C.gold));
  const lamp = (x, y, col) => l(`M${x},0 V${y}`, INK, 1) + c(x, y + 6, 15, s.glow('#fff0b0')) + p(`M${x - 7},${y + 7} Q${x - 7},${y - 1} ${x},${y - 1} Q${x + 7},${y - 1} ${x + 7},${y + 7}Z`, col, 1.8) + e(x, y + 7, 7, 1.8, '#fffbe0', 1.2);
  back += lamp(28, 14, C.ver) + lamp(210, 20, C.cob);
  let floor = r(-2, 128, 244, 54, s.lin([[0, '#eafcff'], [1, '#8fd3e4']])) + l('M-2,128.4 H242', INK, 1.8) + l(range(9, (i) => `M${120 + (i - 4) * 30},128 L${120 + (i - 4) * 64},182`) + 'M-2,138 H242 M-2,154 H242', '#6ab8cc', 1) + p('M58,140 L74,154 H40L30,140Z M128,154 H168 L190,182 H132Z M150,138 L166,138 L184,154 H160Z', '#ffffff', 0, INK, 'opacity=".7"') + l('M20,133 h16 M196,134 h18 M84,146 h14', '#fff', 2.4);

  // ---- under the stairs: the bench of waiting husbands
  const husband = (x, y, top, o) => figure(s, { x, y, s: 0.44, dir: 1, light: -1, top, legs: true, hem: 62, bottom: '#e6dcc0', w: 2.2, near: { at: [[-20, 44], [-2, 50]], hand: 'grip' }, far: { at: [[20, 44], [6, 50]], hand: 'grip', turn: 180 }, ...o });
  const plant = (x, y, k) => at(x, y, k, 0, p('M0,-10 C-12,-14 -14,-26 -10,-32 C-4,-28 0,-20 0,-10 C-2,-24 2,-34 8,-38 C12,-30 8,-18 0,-10 C8,-20 16,-22 20,-20 C18,-12 10,-8 0,-10Z', '#2fa35a', 1.6), l('M0,-10 Q-6,-18 -9,-28 M0,-10 Q4,-24 7,-34 M0,-10 Q8,-16 17,-19', '#9be08a', 0.9), p('M-8,-11 H8 L6,3 H-6Z', C.ver, 1.8), l('M-7.4,-7 H7.4', C.gold, 1.8));
  const bench = husband(158, 88, C.par, { face: { hair: HATS.beard, hairC: '#d8d4de', mouth: 'flat', eyes: 'shut', brow: 1, tilt: 14, over: p('M-9.6,-2 C-11,-13 -6,-17 1,-17 C8,-17 11,-13 10.4,-5 Q0,-10 -9.6,-2Z', C.cream, 1.6) } }) + husband(178, 87, C.cob, { face: { mo: 'thick', mouth: 'flat', eyes: 'half', gaze: [0, 0.2], brow: 1.6 } }) + husband(197, 89, C.mar, { dir: -1, face: { mo: 'thin', mouth: 'o', eyes: 'shut', tilt: 20 } }) + p('M146,122 H210 V127 H146Z', C.woodL, 2) + l('M150,127 v6 M206,127 v6', INK, 3) + bag(152, 129, 0.95, C.rani) + bag(166, 130, 1.05, C.gold, C.ver) + bag(181, 129, 0.95, C.ver) + bag(194, 130, 1.05, C.teal) + bag(207, 129, 0.95, '#8a4be0') + at(178, 85, 1, 0, '');

  // ---- the escalator
  const X0 = 14, X1 = 250, tread = 11, rise = tread * 0.44;
  const zig = (n0, n1) => { let d = `M${X0 + n0 * tread},${step(X0 + n0 * tread) + 1}`; for (let i = n0; i < n1; i++) d += `h${tread}v${-rise}`; return d; };
  const stairs = (() => { const d = zig(-13, 24); return p(d + `v11 L${X0 - 13 * tread},${step(X0 - 13 * tread) + 12}Z`, '#4a5a7a', 1.8) + l(d, '#ffd35a', 1.5) + l(range(37, (i) => { const x = X0 + (i - 13) * tread; return `M${x + 2},${step(x) + 3.4} h7`; }), '#8fa3c8', 1); })();
  const skirt = p(`M${X0 - 12},${step(X0) + 9} L${X1},${step(X1) + 7} V${step(X1) + 21} L${X0 + 14},${step(X0) + 18} H${X0 - 12}Z`, C.ver, 3) + p(`M${X0 - 10},${step(X0) + 13} L${X1},${step(X1) + 12} V${step(X1) + 20} L${X0 + 14},${step(X0) + 17} H${X0 - 10}Z`, '#8f1a1a', 0, INK, 'opacity=".5"') + range(9, (i) => s.put(flower(s, C.gold, C.cream, C.ver), 38 + i * 25, step(38 + i * 25) + 13.4, 0.42)) + l(`M${X0 - 8},${step(X0) + 11} L${X1},${step(X1) + 9}`, C.gold, 1.2, 'stroke-dasharray="3 2.4"');
  const farRail = l(`M${X0 + 2},${rail(X0 + 2) + 4} L${X1},${rail(X1) + 4}`, INK, 4) + l(`M${X0 + 2},${rail(X0 + 2) + 4} L${X1},${rail(X1) + 4}`, '#5a6a8a', 1.8);
  const glass = p(`M${X0 + 2},${step(X0) + 6} V${rail(X0) + 3} L${X1},${rail(X1) + 2} V${step(X1) + 6}Z`, '#a8ecf8', 0, INK, 'opacity=".32"') + l(range(5, (i) => { const x = 46 + i * 44; return `M${x},${rail(x)} V${step(x) + 5}`; }), '#5fa9c8', 1.6) + l(range(5, (i) => { const x = 56 + i * 44; return `M${x},${rail(x) + 8} l8,8 M${x + 6},${rail(x) + 6} l5,5`; }), '#fff', 1.8, 'opacity=".9"');
  const railPath = `M${X0 + 6},${step(X0) + 8} Q${X0 - 12},${step(X0) + 6} ${X0 - 10},${rail(X0) + 10} Q${X0 - 8},${rail(X0) + 1} ${X0 + 2},${rail(X0)} L${X1},${rail(X1)}`;
  const nearRail = l(railPath, INK, 8.4) + l(railPath, '#3a3560', 5) + l(railPath, '#8f86c8', 1.2, 'transform="translate(-.6 -1.6)"');

  // ---- grandfather
  const bx = 102, top = '#fff4d6', topD = '#c9a878';
  const legsAt = (a, b) => [a, b].map(([x, y, q], i) => limb([[bx + (i ? 6 : -4), 82], [(bx + x) / 2 + q, (82 + y) / 2 - 2], [x, y - 3]], 9, i ? '#e8d8b0' : '#fffaf0', { ink: 2.2, shade: topD }) + at(x, y - 1, 1, -4, p('M-5,-3 H4 Q11,-2 10.6,2 H-5 Q-6.6,0 -5,-3Z', C.ver, 1.8), l('M-3,-.6 h9', C.gold, 1.2), p('M9,-1 q4,-2 3.4,-5 l-3.6,2.6Z', C.ver, 1.2))).join('');
  const baba = (o, more) => figure(s, { x: 105, y: 45, s: 0.86, dir: -1, light: -1, skin: SKIN.brown, top, shade: topD, legs: false, hem: 50, wide: 3, w: 2.9, vest: '#2f6b4a', behind: '', ...more, face: { hair: (h) => HATS.beard(h) + HATS.turban(C.cream, null)(h), hairC: '#f2eff4', mouth: 'o', eyes: 'wide', gaze: [0.5, 1], brow: 3, blush: 0.5, ...o } });
  const hugs = limb([[96, 66], [84, 78], [99, 82]], 9, top, { ink: 2.2, shade: topD }) + at(98, 81, 1, -22, hand('grip', SKIN.brown, 1.4)) + limb([[118, 65], [129, 73], [113, 78]], 9, topD, { ink: 2.2 }) + at(114, 77, [-1, 1], 24, hand('grip', SKIN.brown, 1.4));
  const shawl = p('M90,62 Q104,74 122,60 L125,66 Q106,82 88,69Z', C.ver, 2) + l('M90,66 Q105,78 123,63.6', C.gold, 1.4, 'stroke-dasharray="2.4 2"');

  // ---- grandmother is having the best day of her life
  const dadi = (o, more) => figure(s, { x: 150, y: 22, s: 0.62, dir: -1, light: -1, skin: SKIN.wheat, fem: true, top: C.rani, shade: C.raniD, bottom: C.gold, w: 2.7, hem: 74, wide: 3, collar: '', inside: dots(Array.from({ length: 12 }, (_, i) => [-14 + (i % 4) * 9, 34 + Math.floor(i / 4) * 11]), 2.6, C.gold), near: { at: [[-24, 38], [-20, 54]], hand: 'grip', turn: 90, cuff: C.gold, hold: at(7, 2, 1, -90, l('M-3,-9 q0,-5 3,-5 q3,0 3,5', INK, 1.4), p('M-7,-9 H7 L8,6 H-8Z', C.gold, 1.6), c(0, -2, 2.6, C.ver)) }, far: { at: [[26, 32], [30, 14]], hand: 'point', turn: 160, cuff: C.gold }, ...more, face: { ...scarf('#fff6e4', '#c9b6d6', C.par, '#d8d4de'), mouth: 'lipgrin', eyes: 'happy', blush: 0.7, face: glasses(C.cob), ...o } });
  // ---- grandchild films it for the family group
  const kid = (o, x = 58, more) => figure(s, { x, y: step(x) - 47, s: 0.46, dir: 1, light: -1, skin: SKIN.wheat, top: C.cob, bottom: '#3a3560', shoes: C.ver, w: 2.6, hem: 58, inside: p('M-30,40 H30 V48 H-30Z', C.gold, 0), far: { at: [[22, 30], [28, 8]], hand: 'grip', turn: -90, hold: at(6, 0, 1, 0, r(-7, -6, 6, 13, '#1b1730', 1.6, 1.4), r(-2.6, -5, 1.4, 11, '#8fe0ff')) }, near: { at: [[-22, 38], [-14, 48]], hand: 'grip' }, ...more, face: { hair: 'fringe', mouth: 'grin', eyes: 'happy', ...o } });
  const pigeon = at(226, rail(226) - 2, 0.75, 0, l('M-1,-2 V1 M1.6,-2 V1', C.ver, 1.1), p('M-11,-2 L-5,-7 C-3,-11 3,-11 5,-13 C7,-16 11,-15 10.6,-11.6 C10.4,-6 6,-1.4 0,-1.6Z', '#aab4cc', 1.6), c(8.4, -12.6, 0.9, INK), p('M10.6,-12.4 l3,.8 l-3,.8Z', C.mar, 0.6));

  const lift = [farRail];
  if (!joke) return s.out([back, floor, bench, plant(134, 131, 0.9), lift, stairs, dadi({}), kid({}), glass, legsAt([84, step(84), -5], [124, step(124), 4]), baba({}), skirt, nearRail, pigeon, shawl, hugs]);

  // ---- the joke: down the up escalator, for ever
  const whirl = act('whirl', at(103, 84, 1.12, 0, range(7, (i) => at(0, 0, 1, i * 51.4, l('M3,0 L13,2', INK, 7.4), l('M3,0 L13,2', i % 2 ? '#fffaf0' : '#e8d8b0', 4), at(14, 2, 0.62, 70, p('M-5,-3 H4 Q11,-2 10.6,2 H-5 Q-6.6,0 -5,-3Z', C.ver, 2.6)))), c(0, 0, 21, 'none', 2, '#fff', 'stroke-dasharray="20 14" opacity=".9"'), c(0, 0, 25, 'none', 1.6, '#fff', 'stroke-dasharray="12 22" opacity=".8"')));
  const runner = baba({ mouth: 'grit', eyes: 'wide', gaze: [1.1, 0.3], brow: -1.6, blush: 0.9 }, { y: 37, tilt: 16, hem: 44, far: { at: [[26, 38], [32, 20]], hand: 'grip', turn: -60, cuff: C.gold }, near: { at: [[-26, 36], [-16, 52]], hand: 'grip', turn: 60, cuff: C.gold }, front: p('M-15,20 Q0,34 15,20 L17,27 Q0,43 -17,28Z', C.ver, 2) + p('M-13,22 C-22,16 -28,26 -40,15 C-43,20 -40,24 -46,28 C-34,34 -26,27 -14,31Z', C.ver, 2) + l('M-16,26 C-24,21 -30,29 -41,22', C.gold, 1.4, 'stroke-dasharray="2.4 2"') });
  const speed = l('M128,52 h16 M130,62 h22 M128,72 h14', '#fff', 3.4) + l('M128,52 h16 M130,62 h22 M128,72 h14', '#5fa9c8', 1.2);
  const tortoise = at(64, rail(64) - 4, 1, -23, l('M-7,-2 v3 M5,-2 v3', INK, 5), l('M-7,-2 v3 M5,-2 v3', '#7fd04a', 2.8), p('M8,-3 C12,-2 13,-6 15,-9 C19,-11 22,-8 20,-5 C17,-3 14,0 8,0Z', '#7fd04a', 1.6), p('M-12,-2 C-12,-13 9,-13 10,-2Z', '#2f8f4a', 2), l('M-8,-3 L-5,-8 L0,-9 L5,-8 L7,-3 M-5,-8 L-3,-3 M5,-8 L2,-3', '#a8e07a', 1.2), dots([[17.6, -7.4]], 1.4, INK), l('M18,-4.6 q1.4,0 2,-1', INK, 0.8));
  return s.out([back, floor, bench, plant(134, 131, 0.9), lift, act('belt', stairs), until(0.8, dadi({})), later(0.8, act('laugh', dadi({ mouth: 'shout' }))), until(1.5, kid({})), later(1.5, kid({ mouth: 'shout' }, 47)), glass, until(0.55, act('slip', legsAt([84, step(84), -5], [124, step(124), 4]), baba({}))), later(0.55, act('puff', speed), act('bounce', runner), whirl), skirt, nearRail, later(1.3, act('ride', tortoise)), pigeon, until(0.55, act('slip', shawl, hugs)), later(0.9, act('sweat', drops([[126, 28, 1.3], [134, 38, 1.1], [122, 18, 1.1], [80, 26, 1]])))], `${MOVES}
    .belt{animation:belt 2.7s .1s linear both}@keyframes belt{from{transform:none}to{transform:translate(121px,-53.2px)}}
    .slip{animation:slip .45s .1s ease-in both}@keyframes slip{to{transform:translate(14px,-6.2px) rotate(3deg)}}
    .whirl{transform-origin:103px 84px;animation:whirl 2.2s .55s linear both}@keyframes whirl{to{transform:rotate(-1800deg)}}
    .bounce{animation:bounce .22s .55s 10 ease-in-out both}@keyframes bounce{50%{transform:translate(-3px,-3px)}}
    .laugh{transform-origin:150px 80px;animation:laugh .26s .8s 7 ease-in-out both}@keyframes laugh{50%{transform:rotate(3deg) translateY(-1px)}}
    .puff{animation:puff .3s .55s 7 linear both}@keyframes puff{from{transform:translateX(-6px)}to{transform:none}}
    .sweat{transform-origin:106px 40px;animation:sweat .6s .9s 3 ease-out both}@keyframes sweat{from{transform:scale(.7)}}
    .ride{animation:ride 1.4s 1.3s linear both}@keyframes ride{from{transform:translate(-46px,20px)}}`);
}
