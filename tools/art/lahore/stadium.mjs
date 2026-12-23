import { C, INK, MOVES, SKIN, act, arch, at, bricks, c, dots, e, hand, l, later, limb, p, r, range, rng, until } from '../kit-a.mjs';
import { figure, sparkle } from './parts.mjs';

// ---------- Gaddafi Stadium: last ball, floodlights on, and the moon in the wrong place ----------
export default function stadium(s, joke) {
  const rand = rng(77);
  let back = r(0, 0, 240, 110, s.lin([[0, '#07123f'], [0.5, '#1d3f9a'], [1, '#5f8fe0']])) + dots(Array.from({ length: 26 }, () => [rand() * 240, rand() * 34]), 0.9, '#fff6c8') + p('M196,20 L70,130 H190Z M24,18 L60,130 H190Z', '#cfe6ff', 0, INK, 'opacity=".13"');
  const tower = (x, d) => at(x, 0, [d, 1], 0, l('M-3,70 L-1,20 M5,70 L3,20 M-2.6,58 L4.4,48 M-2,44 L3.6,36 M-1.4,32 L3.2,26', '#8fa3c8', 1.6), r(-13, 5, 28, 17, '#2a3560', 2, 1), c(0, 14, 26, s.glow('#dff2ff')), dots(Array.from({ length: 12 }, (_, i) => [-8.6 + (i % 4) * 6.4, 8.8 + Math.floor(i / 4) * 5]), 4, '#fffbe0', 0.5));
  back += tower(22, 1) + tower(212, -1);

  // ---- the stand: brick arches above, three tiers of people below
  const brick = bricks(s, '#c8502e', { w: 6, h: 2.6 });
  const curve = (y) => `Q120,${y - 11} 244,${y}`;
  back += p(`M-4,58 ${curve(58)} V114 H-4Z`, '#2a2352', 1.6) + p(`M-4,46 ${curve(46)} V64 Q120,53 -4,64Z`, brick, 2);
  back += p(range(17, (i) => { const x = -4 + i * 14.8, y = 46.6 - 5.4 * (1 - ((x - 116) / 124) ** 2); return arch(x + 2, y + 1.6, 10.6, 14); }), '#ffcf6a', 1.3) + l(range(17, (i) => { const x = 3.4 + i * 14.8, y = 46.6 - 5.4 * (1 - ((x - 120) / 124) ** 2); return `M${x},${y + 6} v9`; }), '#a8442a', 1);
  const cols = [C.ver, C.gold, C.rani, '#7fd8ff', C.cream, C.mar, C.par, '#b58aff'], seats = cols.map(() => []), faces = [[], []], arms = [];
  for (let row = 0; row < 5; row++) for (let i = 0; i < 38; i++) {
    const x = -2 + i * 6.5 + (row % 2) * 3.2 + rand(), y = 68 + row * 8.4 - 5.4 * (1 - ((x - 120) / 124) ** 2);
    seats[Math.floor(rand() * 8)].push([x, y + 4]);
    faces[rand() > 0.5 ? 0 : 1].push([x, y]);
    if (rand() > 0.82) arms.push(`M${x - 2},${y + 3} l-2,-6 M${x + 2},${y + 3} l2,-6`);
  }
  const crowd = l(arms.join(''), '#e8b078', 1.3) + seats.map((q, i) => dots(q, 5.4, cols[i])).join('') + dots(faces[0], 3.6, SKIN.wheat[0], 0.5) + dots(faces[1], 3.6, SKIN.brown[0], 0.5);
  const flag = (x, y, a, b, rot) => at(x, y, 1, rot, l('M0,0 V-15', INK, 1.4), p('M0,-15 q4,-3 7,0 t7,0 V-6 q-3,3 -7,0 t-7,0Z', a, 1), dots([[4, -10], [10, -10]], 2.4, b));
  // one aunt in the front row has brought the whole kitchen
  const aunt = at(86, 100, 1, 0, p('M-8,2 C-9,-6 -5,-9 0,-9 C5,-9 9,-6 8,2Z', C.par, 1.2), c(0, -13, 4.6, SKIN.wheat[0], 1.1), p('M-5,-11 C-6,-20 6,-20 5,-11 Q3,-16 0,-16 Q-3,-16 -5,-11Z', C.rani, 1), dots([[-1.4, -13], [1.6, -13]], 1, INK), l('M-1.2,-11 q1.4,1 2.6,0', INK, 0.7), r(5, -8, 12, 9, '#c4d4e4', 1.2, 1), l('M5,-5 h12 M5,-2 h12', '#6a7a98', 1), l('M7,-8 q4,-5 8,0', INK, 1.2), l('M10,-14 q-2,-3 0,-5 M13,-14 q2,-3 0,-5', '#fff', 1));
  back += crowd + flag(60, 86, C.gold, C.ver, -8) + flag(108, 80, C.rani, C.cream, 6) + flag(170, 84, '#7fd8ff', C.cob, 8) + flag(212, 90, C.mar, C.cream, -6) + aunt;
  // boundary boards carry pictures, no words
  const icons = [['#ffd34d', () => c(0, 0, 2.6, C.ver, 0.8) + l('M-2,-1.6 q2,1.6 4,3.2', '#fff', 0.6)], ['#7fd8ff', () => p('M-4,2 L-2,-3 H2 L4,2Z', C.cob, 0.8)], ['#ff9cc8', () => p('M0,3 C-5,0 -4,-3 -2,-3 Q0,-3 0,-1.4 Q0,-3 2,-3 C4,-3 5,0 0,3Z', C.ver, 0.8)], ['#a8e08a', () => p('M-4,-1 H4 L3,3 H-3Z', C.mar, 0.8) + l('M4,0 q3,0 0,2.4', INK, 0.8)]];
  back += range(9, (i) => at(8 + i * 28, 108, 1, 0, r(-14, -5, 28, 9.6, icons[i % 4][0], 1.4), at(-6, -0.4, 1, 0, icons[i % 4][1]()), at(6, -0.4, 1, 0, icons[(i + 1) % 4][1]())));

  // ---- the field: mown stripes, worn pitch
  let field = r(-2, 112, 244, 70, '#2f9a4a') + p(range(7, (i) => `M${120 + (i - 3.5) * 34},112 h17 l${(i - 3) * 30},70 h-46Z`), '#46b85a', 0) + l('M-2,112.6 H242', '#fff', 1.6) + p('M112,118 H204 L232,182 H78Z', '#e0b878', 1.4, '#a87a3f') + l('M100,132 H214 M92,150 H222', '#fff', 2) + l(range(26, () => { const y = 122 + rand() * 54; return `M${100 + rand() * 110},${y} h${3 + rand() * 5}`; }), '#b88a4a', 1) + l(range(30, () => { const x = rand() * 84, y = 118 + rand() * 58; return `M${x},${y} l-1,-3 M${x},${y} l1.4,-3`; }), '#1f7a3a', 0.8);
  // the ground cat, fielding at sleepy mid-off
  const cat = at(147, 131, 0.9, 0, p('M-9,0 C-11,-7 -4,-9 1,-8 L3,-11 L5,-8.4 L8,-11 L9,-7 Q11,-2 7,0Z', '#ee9440', 1.7) + l('M-5,-7.6 q1,3 0,5 M-1,-8 q1,3 0,5', '#b45a1c', 1.3) + l('M3.6,-4.6 q1,1 2,0 M7,-4.6 q1,1 2,0', INK, 0.7));

  // ---- the moon, trying to sleep
  const moon = (o, x = 45, y = 26, k = 1) => at(x, y, k, 0, s.form('M0,-17 A17,17 0 1 1 -0.1,-17Z', '#ffeeb0', [p('M4,-20 C16,-8 14,10 -2,19 H20 V-20Z', '#d9a84a', 0, INK, 'opacity=".5"'), dots([[-10, -6], [10, 9]], 5, '#ecc878'), dots([[-7, 11], [12, -4], [-13, 4]], 3, '#ecc878')], 2.8), o.eyes, o.mouth, e(-8.6, 3.4, 2.8, 1.8, '#ff9a7a', 0, INK, 0, 'opacity=".7"') + e(8.6, 3.4, 2.8, 1.8, '#ff9a7a', 0, INK, 0, 'opacity=".7"'), o.top ?? '');
  const cap = p('M-14,-8 C-12,-22 2,-26 12,-20 C20,-18 24,-10 22,-2 C18,-8 16,-10 13,-8 Q0,-18 -14,-8Z', C.cob, 2.2) + l('M-14.4,-7.6 Q0,-18.6 13.6,-7.6', INK, 5.6) + l('M-14.4,-7.6 Q0,-18.6 13.6,-7.6', '#fff', 3.4) + c(21.6, 0, 3.4, '#fff', 1.6) + dots([[-3, -18], [5, -19], [13, -14]], 2, C.gold);
  const asleep = { eyes: l('M-9,-1 q3,3 6,0 M3,-1 q3,3 6,0', INK, 1.8), mouth: e(0, 6.4, 2, 2.4, '#8a4a3a', 1.2), top: cap };
  const halo = c(45, 26, 34, s.glow('#ffeeb0'));

  // ---- batsman
  const kit = '#ff8a1f', kitD = '#b8481a';
  const pad = (d, lines) => p(d, '#fffaf0', 3) + l(lines, '#b8c0d8', 1.3);
  const legs = p('M144,92 L122,110 L112,128 L124,131 L136,116 L158,98Z', '#2a4fc0', 2.8) + p('M150,92 L166,110 L172,129 H186 L180,106 L166,90Z', '#1d3890', 2.8) + pad('M131,103 L121,99 Q115,103 113,109 L104,127 L117,132 L128,117Z', 'M117,106 l9,6 M113,113 l9,5 M109,120 l9,5') + pad('M162,100 L174,96 Q181,102 181,109 L186,129 L172,132 L167,116Z', 'M168,108 l11,-3 M169,115 l12,-3 M171,122 l12,-3') + p('M103,126 Q95,127 94,132 H118 L117,129Z', '#fff', 2.4) + p('M172,130 H187 Q195,130 195,134 H171Z', '#fff', 2.4) + l('M98,131.6 h16 M176,132.8 h15', C.ver, 1.4);
  const helmet = () => p('M-11,1 C-13,-14 -7,-20 1,-20 C10,-20 13,-13 11.6,-5 L19,-3 Q18.6,-.4 14,-1 L4,-5 Q-4,-6 -6,2 L-7,9 L-11,8Z', '#2a4fc0', 2) + p('M4,-19 C11,-18 13,-12 11.6,-5 L6,-6 C8,-11 7,-16 4,-19Z', '#14256a', 0, INK, 'opacity=".7"') + l('M-8,-12 Q-4,-17 2,-17', '#8fb0ff', 1.6) + l('M-6,3 Q4,6.4 13.4,2 M-6.6,8 Q4,12 12.4,7 M13.6,-.6 L12,8', INK, 2.4) + l('M-6,3 Q4,6.4 13.4,2 M-6.6,8 Q4,12 12.4,7 M13.6,-.6 L12,8', '#d8e4f8', 1.1) + c(1, -14, 2.6, C.gold, 0.9);
  const batter = (o) => figure(s, { x: 148, y: 50, s: 0.84, dir: -1, light: -1, skin: SKIN.tan, top: kit, shade: kitD, legs: false, hem: 58, w: 3, tilt: 6, inside: p('M-30,30 L30,44 V52 L-30,38Z', '#fff', 0) + p('M-30,40 L30,54 V58 L-30,44Z', '#2a4fc0', 0), face: { mo: 'thick', stubble: true, mouth: 'grit', eyes: 'wide', gaze: [0.8, -0.9], brow: -1, hair: helmet, ...o } });
  const bat = at(120, 64, 0.88, 36, l('M14,0 L-6,0', INK, 7), at(-6, 0, 1, 0, p('M0,-2.4 H-10 L-14,-6 H-50 Q-54,-6 -54,0 Q-54,6 -50,6 H-14 L-10,2.4 H0Z', '#f0c47a', 2.8), p('M-14,1 H-53 Q-53,6 -50,6 H-14Z', '#b8803a', 0, INK, 'opacity=".7"'), l('M-18,-3 H-48 M-20,3.4 H-34', '#fff0c8', 1.2), p('M-24,-6 h5 v12 h-5Z M-34,-6 h5 v12 h-5Z', C.ver, 0.8)), l('M14,0 L-7,0', C.cob, 4.4), l('M-1,-2 v4 M-4,-2 v4', '#8fb0ff', 0.9));
  const sleeves = limb([[160, 72], [142, 80], [130, 70]], 8.6, kitD, { ink: 2 }) + limb([[136, 70], [132, 80], [124, 70]], 8.6, kit, { ink: 2 }) + at(129, 73, 1.05, -140, hand('grip', ['#fffaf0', '#c4c8dc', '#ffffff'], 1.8)) + at(123, 69, 1.05, -140, hand('grip', ['#fffaf0', '#c4c8dc', '#ffffff'], 1.8));
  const stumps = l('M190,104 V132 M196,104 V132 M202,104 V132', INK, 4.6) + l('M190,104 V132 M196,104 V132 M202,104 V132', '#ffdf98', 2.4) + l('M188.6,103 h7 M197,103 h6.6', INK, 3) + l('M188.6,103 h7 M197,103 h6.6', C.ver, 1.4);
  const spark = at(80, 21, 0.8, 0, p('M0,-15 L3,-5 L12,-10 L6,-1 L15,3 L5,4 L6,13 L-1,6 L-9,12 L-6,3 L-15,0 L-6,-3 L-10,-11 L-2,-6Z', C.gold, 2), p('M0,-8 L2,-2 L8,0 L2,2 L0,8 L-2,2 L-8,0 L-2,-2Z', '#fff'));
  const ball = c(0, 0, 4, C.ver, 1.6) + l('M-2.6,-2 Q0,0 2,3', '#fff', 0.9) + c(-1.4, -1.6, 0.9, '#ff9a8a');

  // ---- the keeper has already started shouting
  const keeper = figure(s, { x: 215, y: 85, s: 0.46, dir: -1, light: -1, skin: SKIN.wheat, top: '#8a4be0', shade: '#4a1f9a', bottom: '#fffaf0', w: 2.6, hem: 58, shoes: '#fff', inside: p('M-30,40 H30 V48 H-30Z', C.gold, 0), far: { at: [[24, 36], [30, 18]], hand: 'open', turn: -60, size: 1.7, skin: ['#3fc06a', '#1f7a3f', '#9be8a8'] }, near: { at: [[-24, 36], [6, 34]], hand: 'open', turn: -40, size: 1.7, skin: ['#3fc06a', '#1f7a3f', '#9be8a8'] }, face: { hair: 'short', mouth: 'shout', eyes: 'wide', gaze: [0.8, -1], over: p('M-10,-6 C-10,-16 -5,-19 1,-19 C8,-19 11,-14 10.6,-8 L17,-7 Q17,-4.6 12,-5 Q0,-9 -10,-6Z', '#4a1f9a', 1.6) } });
  // ---- the fielder, sure that this one is his
  const fielder = (o, more) => figure(s, { x: 52, y: 78, s: 0.52, dir: 1, light: 1, skin: SKIN.brown, top: '#8a4be0', shade: '#4a1f9a', bottom: '#8a4be0', w: 2.6, hem: 58, shoes: '#fff', inside: p('M-30,40 H30 V48 H-30Z', C.gold, 0), far: { at: [[22, 14], [12, -20]], hand: 'open', turn: -100, short: 0.45 }, near: { at: [[-24, 14], [-14, -20]], hand: 'open', turn: -80, short: 0.45 }, ...more, face: { hair: 'short', mo: 'thin', mouth: 'grin', eyes: 'wide', gaze: [0, -1.2], brow: 1, over: p('M-10,-6 C-10,-16 -5,-19 1,-19 C8,-19 11,-14 10.6,-8 L17,-7 Q17,-4.6 12,-5 Q0,-9 -10,-6Z', '#4a1f9a', 1.6), ...o } });
  const trail = l('M98,58 Q82,52 76,40 M106,48 Q94,44 90,36', '#fff', 2.6, 'opacity=".7"');
  if (!joke) return s.out([back, halo, moon(asleep), field, keeper, cat, stumps, fielder({}), trail, legs, batter({}), bat, sleeves, spark, at(72, 19, 1, 0, ball)]);

  // ---- the joke: six runs, one moon
  const hurt = { eyes: e(-6, -2, 4, 4.6, '#fff', 1.4) + e(6, -2, 4, 4.6, '#fff', 1.4) + dots([[-6, -2], [6, -2]], 2, INK), mouth: e(0, 8, 3.4, 3.8, '#8a2a2a', 1.4) };
  const lump = p('M6,-15 C6,-26 16,-26 16,-11Z', '#ff8a7a', 1.8) + l('M9,-20 q1,-2 3,-2', '#fff', 1.2);
  const plaster = at(-8, -11, 1, -36, r(-6.4, -2.4, 12.8, 4.8, '#f0b890', 1.3, 2.2), r(-6.4, -2.4, 12.8, 4.8, 'none', 0, 2.2), dots([[-1.2, -0.8], [1.2, -0.8], [-1.2, 0.9], [1.2, 0.9]], 0.8, '#a8643a'));
  const cross = (x) => `M${x - 3},-5 l6,6 M${x + 3},-5 l-6,6`;
  const dizzy = { eyes: l(cross(-6) + cross(6), INK, 2.2), mouth: l('M-5,8 q2.5,-3 5,0 t5,0', INK, 1.8), top: lump + plaster };
  const catcher = fielder({ mouth: 'grit', eyes: 'shut', gaze: [0, 0], brow: 2.4 }, { x: 50, y: 82, s: 0.48, far: null, near: null });
  const arms2 = limb([[40, 96], [27, 110], [40, 119]], 6, '#8a4be0', { ink: 1.8 }) + limb([[60, 96], [73, 110], [60, 119]], 6, '#8a4be0', { ink: 1.8 }) + at(39, 118, 0.7, 4, hand('open', SKIN.brown, 1.6)) + at(61, 118, [-0.7, 0.7], -4, hand('open', SKIN.brown, 1.6));
  const stars = [[24, 74, 0.8], [78, 76, 0.9], [18, 98, 0.6], [84, 100, 0.7]].map(([x, y, k]) => sparkle(x, y, k, C.gold)).join('');
  const gone = l('M48,10 l-3,8 l5,3 l-3,7', '#9fb8f0', 1.4) + p('M42,28 q6,-4 12,0 l-3,5 l-3,-3 l-4,4Z', '#ffeeb0', 1.4);
  return s.out([back, until(1.45, halo), later(1.45, gone), until(0.6, moon(asleep)), later(0.6, until(1.4, act('jolt', moon({ ...hurt, top: lump })))), field, keeper, cat, stumps, until(2.05, fielder({})), later(2.05, catcher), later(1.4, act('fall', moon(dizzy, 50, 101, 1))), later(2.05, arms2, stars),
    until(0.6, trail), legs, until(1.2, batter({})), later(1.2, batter({ mouth: 'o', gaze: [0.9, 0.8], brow: 3 })), bat, sleeves, until(0.5, spark), later(0.55, until(0.95, act('bang', at(60, 14, 1.1, 0, p('M0,-15 L3,-5 L12,-10 L6,-1 L15,3 L5,4 L6,13 L-1,6 L-9,12 L-6,3 L-15,0 L-6,-3 L-10,-11 L-2,-6Z', C.ver, 2), p('M0,-8 L2,-2 L8,0 L2,2 L0,8 L-2,2 L-8,0 L-2,-2Z', '#fff'))))), act('shot', at(72, 19, 1, 0, ball))], `${MOVES}
    .shot{transform-origin:72px 19px;animation:shot 1.2s .25s linear both}@keyframes shot{25%{transform:translate(-13px,-10px) scale(.8)}60%{transform:translate(60px,-22px)}100%{transform:translate(180px,-60px)}}
    .bang{transform-origin:60px 14px;animation:bang .35s .55s ease-out both}@keyframes bang{from{transform:scale(.2)}}
    .jolt{transform-origin:45px 8px;animation:jolt .8s .6s ease-in-out both}@keyframes jolt{15%{transform:rotate(-16deg) translate(-3px,0)}35%{transform:rotate(12deg)}55%{transform:rotate(-8deg)}75%{transform:rotate(5deg) translateY(2px)}100%{transform:rotate(0) translateY(4px)}}
    .fall{transform-origin:50px 116px;animation:fall 1s 1.4s both}@keyframes fall{0%{transform:translate(-2px,-70px);animation-timing-function:ease-in}62%{transform:none;animation-timing-function:ease-out}74%{transform:scale(1.14,.84);animation-timing-function:ease-out}88%{transform:scale(.96,1.05)}100%{transform:none}}`);
}
