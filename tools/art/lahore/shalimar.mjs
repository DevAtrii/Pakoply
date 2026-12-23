import { C, INK, MOVES, SKIN, act, arch, at, bird, bricks, c, dots, e, flower, hand, jaali, l, later, p, person, r, range, rng, until } from '../kit-a.mjs';
import { HATS, drops, figure, puff, scarf } from './parts.mjs';

// ---------- Shalimar Bagh: a wedding shoot in the middle of the fountains ----------
export default function shalimar(s, joke) {
  const rand = rng(12);
  let back = r(0, 0, 240, 90, s.lin([[0, '#2fa3ea'], [1, '#d8f6fb']])) + puff(14, 24, 1) + puff(172, 18, 1.1) + puff(96, 12, 0.6) + bird(150, 10, 0.7, '#fff') + bird(60, 12, 0.6, '#fff');
  back += p('M-4,74 Q10,52 24,62 Q34,44 50,60 Q62,50 74,66 H166 Q178,50 190,60 Q204,44 216,62 Q230,52 244,74 V92 H-4Z', '#4fae5e', 1, '#2d7d48') + l(range(18, () => { const x = rand() * 64; return `M${rand() > 0.5 ? x : 236 - x},${60 + rand() * 16} q3,-3 6,0`; }), '#8fd878', 1.2);
  // marble summer pavilion: flat roof, five arches
  const stone = '#fff7e6', shade = '#c9b8d0';
  back += r(68, 40, 104, 40, stone, 1.8) + p('M64,36 H176 L172,42 H68Z', '#f0dcc0', 1.4) + r(72, 28, 96, 9, stone, 1.4) + r(74, 30, 92, 5, jaali(s, shade, '#fffdf6', 3)) + p(range(9, (i) => `M${72 + i * 11},28 q2,-5 4,0Z`), C.ver, 0.8) + r(68, 42, 104, 5, C.ver, 0.8) + l('M70,44.5 H170', C.gold, 1.6, 'stroke-dasharray=".1 3.4"');
  back += range(5, (i) => p(arch(72 + i * 19.6, 50, 17, 30), i % 2 ? '#7d5a96' : '#5a3f7a', 1.2) + p(arch(76 + i * 19.6, 56, 9, 24), i === 2 ? '#bfe9ff' : '#3a2858')) + l(range(6, (i) => `M${70.4 + i * 19.6},48 V80`), shade, 1.6) + p('M72,49 h96 v2 h-96Z', shade);

  // ---- lawns, channel in one-point perspective
  let floor = r(-2, 80, 244, 102, s.lin([[0, '#8fd45a'], [0.3, '#4fae4a'], [1, '#1f7a44']])) + l('M-2,80 H242', '#2d7d48', 1.2);
  floor += p('M88,80 H152 L214,182 H26Z', '#f3dfc0', 1.6) + p('M97,80 H143 L188,182 H52Z', s.lin([[0, '#a5ecf2'], [0.4, '#38b6cf'], [1, '#0f7aa6']]), 2) + l('M92.6,80 L39,182 M147.4,80 L201,182', '#d8663c', 2.2, 'stroke-dasharray="4 2.4"') + l(range(22, () => { const y = 86 + rand() * 90, h = 20 + (y - 80) * 0.38; return `M${120 + (rand() * 2 - 1) * h},${y} q3,-1.4 6,0`; }), '#e4fbff', 1.1);
  const tree = s.sym('cypress', () => p('M-1.6,0 V-6 H1.6 V0Z', '#7a4a2a', 1) + s.form('M0,-46 C7,-34 9,-18 7,-6 Q0,-2 -7,-6 C-9,-18 -7,-34 0,-46Z', '#1f8a50', [p('M2,-48 C2,-30 4,-16 1,-2 H12 V-48Z', '#0f5a3c', 0, INK, 'opacity=".6"'), l('M-4,-12 q2,-3 4,-1 M-4,-20 q2,-3 4,-1 M-2.6,-28 q2,-3 4,-1 M3,-16 q1.6,-2 3,-1 M2,-25 q1.6,-2 3,-1', '#7fd07a', 1.1)], 1.6));
  floor += [[80, 86, 0.6], [160, 86, 0.6], [68, 96, 0.85], [172, 96, 0.85]].map(([x, y, k]) => s.put(tree, x, y, k)).join('');
  // mown stripes, low hedges, brick paths and a rose bed for every colour
  const lawn = (d) => at(120, 0, [d, 1], 0, p('M40,86 L58,86 L112,122 L84,122Z M78,86 L98,86 L130,104 V118Z', '#a8e06a', 0, INK, 'opacity=".45"') + p('M34,84 H122 V88 H37Z M56,102 L122,102 V107 H60Z', bricks(s, '#dd8a5a', { w: 5, h: 2.6 }), 0.8, '#8a4a2a') + p('M36,80 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 q3,-4 6,0 V84 H36Z', '#1f8a50', 1.1) + p('M58,97 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 q4,-5 8,0 V102 H58Z', '#2a9a54', 1.2) + dots(Array.from({ length: 8 }, (_, i) => [62 + i * 8, 98.6]), 2.4, C.ver) + dots(Array.from({ length: 7 }, (_, i) => [66 + i * 8, 100]), 2, C.gold));
  floor += lawn(1) + lawn(-1);
  floor += person({ x: 38, y: 94, s: 0.5, dir: 1, top: C.rani, bottom: C.cream, fem: true, walk: 2, head: { hair: 'dupatta', hat: C.gold } }) + person({ x: 28, y: 94, s: 0.52, dir: 1, top: C.cream, walk: 2, head: { mo: true } }) + person({ x: 226, y: 93, s: 0.5, dir: -1, top: C.mar, bottom: C.cob, walk: 3, kid: true });
  // round beds of roses beside the water
  const f1 = flower(s, C.ver, C.gold), f2 = flower(s, C.rani, C.cream), f3 = flower(s, C.gold, C.ver, C.ver);
  floor += [[12, 116, 0.5], [234, 134, 0.5], [14, 156, 0.62], [34, 168, 0.66], [212, 160, 0.62], [232, 170, 0.66]].map(([x, y, k], i) => s.put([f1, f2, f3][i % 3], x, y, k)).join('');
  const jet = (x, y, k) => at(x, y, k, 0, l('M0,0 V-22 M0,-22 Q-3,-29 -8,-20 T-13,-2 M0,-22 Q3,-29 8,-20 T13,-2 M0,-22 Q-1,-27 -4,-18 T-6,-3 M0,-22 Q1,-27 4,-18 T6,-3', '#2f9fc4', 3.2), l('M0,0 V-22 M0,-22 Q-3,-29 -8,-20 T-13,-2 M0,-22 Q3,-29 8,-20 T13,-2 M0,-22 Q-1,-27 -4,-18 T-6,-3', '#f2fdff', 1.6), dots([[-14, -8], [14, -9], [-9, -25], [10, -26], [0, -31]], 1.8, '#fff'), e(0, 0, 15, 2.6, '#fff', 0, INK, 0, 'opacity=".7"'), r(-2.4, -3, 4.8, 4, C.gold, 1));
  const jets = jet(106, 92, 0.6) + jet(134, 92, 0.6) + jet(77, 118, 0.95) + jet(171, 119, 0.95);
  // sparrows taking a bath
  const sparrow = (x, y, d) => at(x, y, [d, 1], 0, p('M-5,-2 C-4,-6 1,-7 3,-7 C6,-8 7,-5 6,-4 C5,0 -1,2 -5,-2 L-9,-3Z', '#b9834f', 1.1), p('M6.4,-5.6 l2.4,.8 l-2.4,.6Z', INK), c(4.4, -5.4, 0.6, INK), l('M-2,-3 q2,2 4,0', '#6a4526', 0.9));
  const bath = sparrow(180, 131, -1) + sparrow(187, 129, 1) + dots([[176, 125], [184, 121], [190, 123]], 1.4, '#eafcff');
  // marble step they stand on
  const slab = p('M76,122 H166 L174,133 H68Z', '#fffaf0', 2.4) + p('M68,133 H174 V139 H68Z', '#c9b8d0', 2.4) + l('M80,126 H164', shade, 1) + p('M84,124 l6,3 l-6,3 l-6,-3Z M158,124 l6,3 l-6,3 l-6,-3Z', C.ver, 0.8) + e(97, 126, 6, 2, '#8f7aa0', 1) + dots([[95, 126], [97, 126], [99, 126]], 1, '#3a2858');

  // ---- groom: gold and cream above, running shoes below
  const gold = s.pat(9, 9, r(0, 0, 9, 9, '#f9e6b4') + p('M4.5,.8 q3,3 0,6 q-3,-3 0,-6Z', '#e0a02a') + dots([[0, 7], [9, 7], [0, 2], [9, 2]], 1.2, '#d8902a'));
  const groom = (o, more) => figure(s, { x: 97, y: 43, s: 0.77, dir: 1, light: -1, skin: SKIN.wheat, top: '#f9e6b4', shade: '#c08a4a', fill: gold, bottom: '#fffdf4', shoes: '#5fd05a', hem: 80, w: 2.6, collar: C.gold, sleeve: '#f9e6b4', inside: l('M0,22 V84', C.ver, 3) + dots(Array.from({ length: 7 }, (_, i) => [0, 27 + i * 8]), 2.2, C.gold), front: l('M-11,20 C-14,40 -8,56 0,58 C8,56 14,40 11,20', INK, 7) + l('M-11,20 C-14,40 -8,56 0,58 C8,56 14,40 11,20', C.ver, 5, 'stroke-dasharray=".1 5"') + l('M-11,22.6 C-14,40 -8,56 0,58 C8,56 14,40 11,22.6', '#fff8e0', 3.6, 'stroke-dasharray=".1 5" stroke-dashoffset="2.5"'), far: { at: [[23, 44], [17, 60]], hand: 'grip', turn: 90, cuff: C.ver }, near: { at: [[-24, 44], [-19, 62]], hand: 'grip', turn: 90, cuff: C.ver }, ...more,
    face: { mo: 'thick', hairC: '#20120f', hair: HATS.turban(C.ver, C.gold), mouth: 'flat', eyes: 'open', gaze: [-0.8, 0.6], brow: 1.4, ...o } });
  // ---- bride: poses, whatever happens
  const zari = s.pat(10, 10, r(0, 0, 10, 10, '#c8142e') + s.put(f3, 5, 5, 0.17) + dots([[0, 0], [10, 0], [0, 10], [10, 10]], 1.6, C.gold));
  const skirt = s.form('M-12,42 C-20,60 -34,84 -42,103 Q0,114 44,103 C36,84 22,60 12,42Z', zari, [p('M6,40 C10,70 12,90 10,114 H50 V40Z', '#5a0820', 0, INK, 'opacity=".45"'), l('M-6,46 Q-16,76 -22,108 M0,46 V110 M6,46 Q14,76 22,108', '#7a0a20', 1.2), p('M-46,93 Q0,104 48,93 V114 H-46Z', C.gold, 1.6), l('M-44,99 q4,-5 8,0 t8,0 t8,0 t8,0 t8,0 t8,0 t8,0 t8,0 t8,0 t8,0 t8,0', C.ver, 1.8), dots(Array.from({ length: 12 }, (_, i) => [-40 + i * 7.3, 104.4 - Math.abs(i - 5.5) * 0.5]), 1.8, C.par)], 3.2);
  const bride = figure(s, { x: 138, y: 47, s: 0.76, dir: -1, light: 1, skin: SKIN.wheat, fem: true, top: '#c8142e', shade: '#7a0a20', legs: false, hem: 48, w: 2.8, collar: '', behind: p('M-13,-14 C-26,8 -34,50 -40,96 L-20,92 L-6,20Z', '#e8506a', 2.6) + l('M-14,-10 C-25,12 -32,52 -37,93', C.gold, 1.6, 'stroke-dasharray="2.4 1.6"'), front: skirt + l('M-13,43 H13', INK, 5) + l('M-13,43 H13', C.gold, 3), neck: l('M-8,17 Q0,31 8,17', INK, 5) + l('M-8,17 Q0,31 8,17', C.gold, 3.4, 'stroke-dasharray=".1 3.6"') + c(0, 26, 2.6, C.par, 0.9), far: { at: [[22, 38], [15, 16]], hand: 'open', turn: -100, short: 0.45, cuff: C.gold }, near: { at: [[-26, 34], [-14, 47]], hand: 'open', turn: 30, short: 0.45, cuff: C.gold },
    face: { ...scarf('#e8203a', '#8f0f24', C.gold), mouth: 'lips', eyes: 'half', gaze: [0.9, -0.3], brow: -0.4, blush: 0.6, tilt: -8, extra: '', face: l('M1.8,-14 L2.6,-9', C.gold, 1.2) + c(2.8, -8, 1.9, C.gold, 0.7) + c(2.8, -8, 0.8, C.ver) + c(5.4, 6.4, 2.4, 'none', 1.8) + c(5.4, 6.4, 2.4, 'none', 1, C.gold) } });

  // ---- photographer in the flower bed. The cap is still on the lens.
  const camera = at(0, 0, 1, 0, r(-9, -7, 19, 14, '#2a2440', 2, 2), r(-5, -11, 9, 5, '#2a2440', 1.6, 1), r(9, -5.4, 9, 11, '#4a4268', 1.8, 1.4), r(17, -6.4, 3.6, 13, C.ver, 1.6, 1), l('M-6,-3 h8', '#8f86b8', 1.2));
  const photographer = (o) => figure(s, { x: 50, y: 78, s: 0.68, dir: 1, light: 1, skin: SKIN.tan, top: '#e8d8b0', shade: '#a98a5a', vest: '#6a7a3a', legs: false, hem: 62, w: 2.6, tilt: 12, far: { at: [[22, 36], [16, 10]], hand: 'grip', turn: -80 }, near: { at: [[-6, 44], [10, 16]], hand: 'grip', turn: -60, over: '' }, face: { hair: HATS.cap(C.cob), mo: 'thin', stubble: true, mouth: 'grin', eyes: 'shut', ...o, face: at(12, 0, 0.9, -6, camera) } });
  const bed = p('M22,130 C20,116 30,112 38,117 C44,108 56,110 60,117 C70,112 78,118 76,130 L80,140 H18Z', '#2f9a4f', 2.4) + l('M28,122 q3,-4 7,-1 M44,118 q4,-4 8,0 M62,122 q4,-3 7,0 M36,128 q4,-3 7,0 M54,128 q4,-3 7,0', '#9be07a', 1.4) + [[30, 125, 0.42], [47, 124, 0.46], [66, 125, 0.42], [38, 133, 0.42], [57, 134, 0.42]].map(([x, y, k], i) => s.put([f2, f1, f3][i % 3], x, y, k)).join('');
  // ---- aunt with the reflector, not impressed
  const aunt = (o) => figure(s, { x: 197, y: 58, s: 0.66, dir: -1, light: 1, skin: SKIN.tan, fem: true, top: '#8a3fc4', shade: '#4f1f80', bottom: C.gold, wide: 6, w: 2.7, collar: '', inside: dots(Array.from({ length: 14 }, (_, i) => [-18 + (i % 5) * 9, 34 + Math.floor(i / 5) * 12]), 2.4, C.gold) + l('M-34,70 H34', C.gold, 3), front: p('M-17,20 C-8,36 8,36 17,22 L18,31 C8,44 -10,44 -19,30Z', C.par, 1.6), far: { at: [[26, 44], [30, 34]], hand: 'grip', turn: -40, cuff: C.gold }, near: { at: [[-10, 50], [26, 50]], hand: 'grip', turn: -20, cuff: C.gold }, face: { ...scarf(C.par, C.parD, C.gold), mouth: 'flat', eyes: 'half', gaze: [0.8, 0.2], brow: -1.4, ...o } });
  const mirror = e(172, 84, 8, 17, '#8f7aa0', 2.6, INK, 10) + e(170.6, 83.6, 6.6, 15, C.gold, 1, INK, 10) + e(169.6, 80, 3, 8, '#fff3b0', 0, INK, 10);
  // a peacock who believes the shoot is about him
  const eyes = [], quills = range(9, (i) => { const a = ((-168 + i * 19.5) * Math.PI) / 180; eyes.push([Math.cos(a) * 19 + 0.01, Math.sin(a) * 19]); return `M0,0 L${eyes[i]}`; });
  const peacock = at(216, 122, 0.95, 0, p('M0,2 L-21,-2 A21,21 0 0 1 21,-2Z', '#1f9a6a', 1.6), l(quills, '#0f6a4a', 0.9), dots(eyes, 5.6, C.gold), dots(eyes, 3.6, C.teal), dots(eyes, 1.8, '#1a2a7a'), l('M-2,6 v5 M2,6 v5', C.mar, 1.2), p('M-6,2 C-7,8 7,8 6,2 C6,-4 3,-7 3,-11 C4,-15 -3,-16 -3.4,-11 C-3,-6 -5,-3 -6,2Z', C.cob, 1.5), p('M-3.2,-12 l-4,1.4 l4,.8Z', C.mar, 0.6), c(-1, -12.4, 0.9, '#fff', 0.3), dots([[-1.2, -12.4]], 0.7, INK), l('M0,-15 l-2,-4 M.6,-15 v-4.4 M1.2,-15 l2,-4', C.cob, 0.8));

  const front = [peacock, aunt({}), mirror];
  if (!joke) return s.out([back, floor, jets, bath, slab, groom({}), bride, front, photographer({}), bed]);

  // ---- the joke: he was standing on a fountain
  const flying = at(97, 26, 1, 0, at(0, 0, 1, -72, at(-97, -72, 1, 0, groom({ eyes: 'wide', mouth: 'shout', gaze: [0, 0.4], brow: 3 }, { lead: 6, far: { at: [[24, 26], [36, 12]], hand: 'open', cuff: C.ver }, near: { at: [[-24, 26], [-36, 12]], hand: 'open', cuff: C.ver } }))));
  const spout = p('M88,130 C92,100 91,70 88,48 C78,40 66,46 60,56 C60,42 74,30 88,34 C94,26 102,26 107,34 C121,30 135,42 135,56 C128,46 117,40 106,48 C103,70 102,100 106,130Z', '#5fd0ea', 2.8) + p('M92,128 C96,100 95,70 92,46 C94,36 100,36 102,46 C99,70 98,100 101,128Z', '#eafcff') + l('M66,52 Q76,38 88,40 M128,52 Q118,38 107,40', '#eafcff', 2.4) + dots([[56, 62], [138, 62], [62, 70], [132, 72], [54, 76]], 3, '#bff2ff', 0.8) + p('M78,132 q3,-9 9,-4 q9,-8 18,0 q7,-5 10,4Z', '#eafcff', 1.8);
  const shoe = at(66, 100, 0.8, -30, p('M0,0 H11 Q18,1 17,6 H-1 Q-2,3 0,0Z', '#5fd05a', 1.8), l('M1,2.6 h10', C.gold, 1.2));
  return s.out([back, floor, jets, bath, slab, until(0.55, groom({})), later(0.55, act('spout', spout), act('lift', flying)), later(0.9, act('drop', shoe)), bride, peacock, until(1.1, aunt({})), later(1.1, aunt({ eyes: 'wide', mouth: 'o', gaze: [0.8, -0.9], brow: 1 })), mirror, act('aim', photographer({})), bed, later(1.4, drops([[120, 70, 1.2], [150, 30, 1.1], [44, 60, 1.1], [170, 58, 1]]))], `${MOVES}
    .spout{transform-origin:97px 131px;animation:spout .5s .55s ease-out both}@keyframes spout{0%{transform:scale(.7,.05)}65%{transform:scale(1.04,1.08)}100%{transform:none}}
    .lift{animation:lift .5s .55s ease-out both,bob .5s 1.05s 3 ease-in-out}@keyframes lift{0%{transform:translateY(80px)}65%{transform:translateY(-8px)}100%{transform:none}}
    @keyframes bob{50%{transform:translateY(5px)}}
    .drop{animation:drop .7s .9s ease-in both}@keyframes drop{from{transform:translateY(-60px)}}
    .aim{transform-origin:50px 122px;animation:aim .4s 1s ease-out both}@keyframes aim{from{transform:rotate(6deg)}to{transform:rotate(-14deg)}}`);
}
