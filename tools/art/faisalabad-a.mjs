// Paints six Faisalabad places and their jokes: node tools/art/faisalabad-a.mjs [part of a name]
import { C, HAIR, INK, SKIN, Sheet, arch, at, awning, bird, bricks, bulbs, c, catAsleep, crow, dark, dots, e, f1, face, g, head, kite, l, limb, lite, mix, p, person, r, range, rng, save, strip } from './kit-a.mjs';
import { DELAY, MOVES, bloom, books, bubble, burst, cog, donkeyHead, drop, figure, goatHead, hen, list, mv, palm, parting, ribbon, roll, umbrella, veil, veilOver } from './kit-d.mjs';

const wanted = process.argv[2] ?? '';
const paint = (id, draw) => {
  if (!id.includes(wanted)) return;
  for (const joke of [false, true]) {
    const s = new Sheet(joke ? `${id}-egg` : id);
    const [body, style = ''] = draw(s, joke);
    save(s.id, s.out(body, joke ? `${style}${MOVES}${DELAY}` : ''));
  }
};

// ---------- Jhang Bazaar: the vegetable king on his mountain, sunrise ----------
const VEG = {
  gobhi: () => p('M-8,3 C-10,-3 -7,-7 -4,-6 C-2,-9 3,-9 4,-6 C8,-7 10,-2 8,3 C5,8 -5,8 -8,3Z', '#4f9e3f', 1.1) + p('M-6,0 C-8,-4 -4,-6.4 -2.6,-5 C-1,-8 3,-7.4 3,-5 C6,-6 7.4,-3 6,0 C6.4,3 3,4 1,3 C-1,4.6 -5,4 -6,0Z', '#fff6df', 0.9) + l('M-4,-2 q1.4,-1.8 2.8,0 M-.4,-4 q1.6,-1.4 2.8,.2 M1.4,-.8 q1.4,-1.6 3,0 M-2.4,1.4 q1.4,-1.6 3,0', '#d9b98c', 0.8) + l('M-7.4,3 Q-5,5.6 -1,6 M7.6,2.6 Q5,5.4 2,6', '#a5dc7a', 0.8),
  tamatar: () => c(0, 0, 5.2, C.ver, 1) + p('M1.4,-5 C6,-4 6.6,3 1.4,5.1 C3.6,2 3.8,-2 1.4,-5Z', C.verD) + p('M0,-3.4 l-3.2,-1.6 l2,-.4 l-.2,-1.8 l1.6,1.2 l1.4,-1.6 l.2,1.8 l2.2,0Z', '#3fae4a', 0.5) + l('M-3.2,-1 Q-3,-3 -1.6,-3.2', '#ffd9c4', 1.1),
  baingan: () => p('M-3,-5 C2,-7 4.6,-4 5.6,0 C7,5 3,9 -1.4,8.4 C-7,7.6 -8,1 -6,-2.4Z', '#6d2c96', 1.1) + p('M3,-4.6 C7,0 7,7 0,8.4 C3,5 4,0 3,-4.6Z', '#3f1566') + l('M-4.6,-1 Q-6,2 -4.4,5', '#c99bea', 1.2) + p('M-5.6,-2 Q-6,-6 -2.6,-6.4 L-3.6,-9.4 L-1.6,-9.8 L-.4,-6.4 Q3,-6 3.4,-3 Q1,-4.6 -.6,-2.6 Q-3,-4.4 -5.6,-2Z', '#3f9a45', 0.8),
  gajar: () => p('M-1,-5 q-5,-3 -4,-8 q2,1 2.6,3 q0,-4 2.4,-5.4 q2,2 1.6,5 q1.6,-2.4 4,-2 q-.4,4.6 -4.6,7.4Z', '#3fae4a', 0.8) + l('M-.6,-6 L-3,-10.6 M.2,-6 V-12 M1,-6 L3.6,-9.6', '#a5dc7a', 0.6) + p('M-3.8,-5 Q0,-7 3.8,-5 Q3.4,3 .4,10 Q-3.2,3 -3.8,-5Z', '#ff8a1f', 1) + p('M1.4,-6 Q4,-5.4 3.8,-5 Q3.4,3 .4,10 Q2.4,2 1.4,-6Z', '#cf5a10') + l('M-3.2,-2 h2.4 M-2.8,1 h1.8 M0,3.4 h1.6', '#b84d0c', 0.7) + l('M-2.4,-4 V-1', '#ffd9a0', 0.8),
  mirch: () => p('M0,-4 C3,-6.4 7,-4.4 6,.6 C5.6,5 3.4,7 0,5.6 C-3.4,7 -5.6,5 -6,.6 C-7,-4.4 -3,-6.4 0,-4Z', '#5fbf3f', 1) + veil('M0,-4 C3,-6.4 7,-4.4 6,.6 C5.6,5 3.4,7 0,5.6 C3,2 3,-1 0,-4Z', '#11693c', 0.7) + l('M0,-4 Q-1.6,1 0,5.4', '#11693c', 0.7) + l('M-4,-2.4 Q-4.6,0 -3.8,2', '#e3f7a8', 1) + p('M-1.4,-4 Q-1.4,-7 1.4,-8 L2,-6.6 Q.8,-6 1.2,-4Z', '#2f7d33', 0.6),
  pyaz: () => p('M0,-5.6 C1,-4 6,-3.4 6,1 C6,5 2.4,6 0,6 C-2.4,6 -6,5 -6,1 C-6,-3.4 -1,-4 0,-5.6Z', '#d2558a', 1) + l('M0,-5 C-4,-2 -4,3 -1,5.8 M0,-5 C4,-2 4,3 1,5.8 M0,-5 V6', '#8f2358', 0.6) + l('M-4,-.6 Q-4.4,1.6 -3.4,3', '#ffd3e6', 1) + l('M0,-5.4 L-1.4,-8 M0,-5.4 L.6,-8.4 M0,-5.4 L2,-7.6', '#8a5a2c', 0.8),
  kaddu: () => p('M0,-5 C5,-8 12,-5 12,1 C12,7 6,9 0,8 C-6,9 -12,7 -12,1 C-12,-5 -5,-8 0,-5Z', '#f58a1f', 1.3) + veil('M4,-6.6 C9,-7.4 12,-4 12,1 C12,7 6,9 0,8 C6,6 8,-1 4,-6.6Z', '#a8420c', 0.6) + l('M0,-5 C-5,-2 -5,5 0,8 M0,-5 C5,-2 5,5 0,8 M-4,-6 C-10,-2 -9,5 -6,7.6 M4,-6 C10,-2 9,5 6,7.6', '#a8420c', 0.8) + l('M-8.6,-2.6 Q-10,1 -8.4,3.6 M-3.6,-3.6 Q-5,0 -4,3', '#ffd08a', 1) + p('M-1.6,-4.6 Q-1,-8 -3,-10 L0,-10.6 Q2.4,-8 1.8,-4.6Z', '#4f7d2f', 0.9),
  dhaniya: () => l('M-1.6,2 L-3,10 M0,2 V11 M1.6,2 L3.4,10', INK, 2.6) + l('M-1.6,2 L-3,10 M0,2 V11 M1.6,2 L3.4,10', '#a5dc7a', 1.3) + p('M-7,2 q-4,-1 -2.4,-4.6 q-2,-4 2,-5 q1,-4.4 5,-3 q3,-3 6,0 q4.4,-1 4.6,3.4 q3.4,1.4 1.4,5 q1.4,3.6 -2.4,4.2 q-3,3 -7,1.6 q-4.4,2 -7.2,-1.6Z', '#36a544', 1.1) + p('M1,4 q4,-3 4.4,-7 q2,-2 1.6,-6 q2,1 1.6,3.4 q3,2 1.4,5 q1.4,3.6 -2.4,4.2 q-3,2 -6.6,.4Z', '#1c7a36') + l('M-6,-1 q1.6,-2 3,-.4 M-4.6,-5 q1.6,-2 3,-.4 M-.6,-7.4 q1.6,-2 3,-.4 M-1,-2.4 q1.6,-2 3,-.4 M-3.4,1.6 q1.6,-2 3,-.4 M3.6,-3.6 q1.4,-1.6 2.6,-.2', '#b9ef7f', 1) + l('M-2.6,5.4 h5.4', C.ver, 1.8),
};
function jhang(s, joke) {
  const rand = rng(7);
  const v = (kind, x, y, k = 1, rot = 0) => s.put(s.sym(kind, VEG[kind]), x, y, k, rot);
  const [sx, sy] = [112, 42];
  // ---- sunrise straight behind him, like a hero on a truck
  let sky = r(0, 0, 240, 130, s.lin([[0, '#2fb0b4'], [0.35, '#9fe0b4'], [0.6, '#ffe58c'], [1, '#ff9f5f']]));
  sky += p(range(20, (i) => { const a = (i / 20) * Math.PI * 2, b = a + 0.16; return `M${sx},${sy} L${sx + Math.cos(a) * 200},${sy + Math.sin(a) * 200} L${sx + Math.cos(b) * 200},${sy + Math.sin(b) * 200}Z`; }), '#fff7c0', 0, INK, 'opacity=".42"') + c(sx, sy, 60, s.glow('#ffb347'), 0, INK, 'opacity=".7"') + c(sx, sy, 35, '#ffd34d', 1.6, '#e8692f') + c(sx, sy, 29, '#fff2a6') + dots(list(30, (i) => [sx + Math.cos(i * 0.2094) * 32, sy + Math.sin(i * 0.2094) * 32]), 2.4, '#e8692f');
  // far lane: houses, wires, porters coming from the wholesale trucks
  const block = (x, y, w, h, col, seed) => { const q = rng(seed); let lit = '', shut = ''; for (let j = 0; j < Math.floor(h / 11); j++) for (let i = 0; i < Math.floor((w - 2) / 7); i++) { const d = `M${x + 2.4 + i * 7},${y + 4 + j * 11} h4 v5.6 h-4Z`; if (q() > 0.6) lit += d; else shut += d; } return r(x, y, w, h, col, 1, 0, '#7a3a44') + veil(`M${x + w * 0.6},${y} h${w * 0.4} v${h} h${-w * 0.4}Z`, '#7a2f5a', 0.3) + p(shut, '#8a5470', 0.5, '#7a3a44') + p(lit, '#fff0a8', 0.5, '#7a3a44') + r(x - 1, y - 1.4, w + 2, 2.4, lite(col, 0.4), 0.6, 0, '#7a3a44'); };
  sky += block(60, 50, 18, 60, '#ee9f7e', 2) + block(76, 60, 16, 50, '#f3b98a', 5) + block(150, 56, 18, 56, '#f0a08c', 3) + block(166, 46, 20, 60, '#e78f7e', 8) + block(186, 58, 18, 50, '#f3b98a', 9);
  sky += p('M80,60 v-6 h6 v6Z M172,46 v-6 h7 v6Z', '#3f9aa8', 0.7) + l('M66,50 v-8 M63,43 h6 M64,45.4 h4', '#7a3a44', 0.7) + bird(74, 30, 0.7, '#5b2a3a') + bird(82, 24, 0.5, '#5b2a3a') + bird(166, 38, 0.5, '#5b2a3a');
  // ---- brick house on the left, plaster house on the right
  const wall = bricks(s, '#c9603a', { w: 6, h: 2.8, seed: 9 });
  const shutters = (x, y, col) => r(x - 1, y - 1, 13, 17, '#fff0cf', 1) + r(x + 0.6, y + 0.6, 9.8, 13.8, '#4a1f3a', 0.7) + p(`M${x + 0.6},${y + 0.6} l-4,-1.6 v14 l4,1.6Z M${x + 10.4},${y + 0.6} l4,-1.6 v14 l-4,1.6Z`, col, 0.9) + l(range(4, (i) => `M${x - 2.8},${y + 2 + i * 3} l2.8,1 M${x + 11},${y + 3 + i * 3} l2.8,-1`), dark(col, 0.4), 0.7);
  let left = r(-2, 8, 42, 130, wall, 1.8) + veil('M30,8 h10 v130 h-10Z', '#3a1020', 0.3) + r(-2, 16, 44, 3.4, '#ffd29a', 1) + shutters(8, 26, C.teal) + shutters(24, 26, C.teal);
  left += l('M-2,50 H46', INK, 3) + l('M-2,50 H46', '#ffd29a', 1.6) + l(range(10, (i) => `M${1 + i * 4.8},50 v8`), INK, 1.2) + l('M-2,58 H46', INK, 1.6) + p('M4,51 h7 l1,9 q-4,1.4 -9,0Z', C.rani, 0.8) + p('M14,51 h8 l-.6,7 h-6.8Z', C.gold, 0.8) + p('M25,51 h6 l1.6,11 h-3.4 l-1.2,-7 l-1.2,7 h-3Z', C.cob, 0.8) + l('M5,54 h6 M15,54 h6', '#fff', 0.7);
  let right = p('M200,14 L242,-6 V140 H200Z', '#f6bd63', 1.8) + veil('M200,14 h6 v126 h-6Z', '#8a3a20', 0.4) + p('M198,17 L242,-3 V4 L198,23Z', '#fff0cf', 1.1) + l('M203,60 L242,52 M203,63 L242,55', '#c8730f', 0.9) + at(210, 26, [1, 1], -10, shutters(0, 0, C.par)) + at(230, 21, 1, -10, shutters(0, 0, C.par)) + p('M206,64 L242,56 V62 L206,70Z', C.ver, 1) + p(range(5, (i) => `M${206 + i * 7.4},${70 - i * 1.6} l3.6,-.8 v4 q-2,2.4 -3.6,.8Z`), C.cream, 0.6) + r(208, 74, 34, 60, '#5a2340', 1) + range(3, (i) => p(`M${211 + i * 9},${78 - i * 1.4} h7 v14 h-7Z`, [C.teal, C.mar, C.rani][i], 0.7) + l(`M${212.4 + i * 9},${82 - i * 1.4} h4.4 M${212.4 + i * 9},${85 - i * 1.4} h4.4`, '#fff', 0.7));
  // patched cloth over the lane, the sun shining through it
  const sheet = (d, col, seams, stitch) => s.form(d, col, [l(seams, dark(col, 0.35), 0.8), l(seams, '#fff3c4', 0.6, 'stroke-dasharray="1 1.4"'), stitch], 1.6);
  const cover = l('M24,8 L60,2 M210,8 L176,2', INK, 0.8) + sheet('M34,-4 H122 L126,9 Q104,16 84,10 Q58,17 32,9Z', '#ff8f4a', 'M60,-4 L56,14 M92,-4 L94,12', p('M66,1 h12 v7 h-12Z', C.rani, 0.5) + l('M67,3 h10 M67,6 h10', '#ffd0e4', 0.7) + veil('M32,9 Q58,17 84,10 Q104,16 126,9 L126,5 Q104,11 84,6 Q58,12 33,5Z', '#a8420c', 0.4)) + sheet('M118,-4 H212 L214,8 Q192,16 168,9 Q144,16 120,9Z', '#35b38a', 'M146,-4 L143,13 M178,-4 L182,12', p('M154,0 h14 v7 h-14Z', C.gold, 0.5) + dots([[157, 3.4], [161, 3.4], [165, 3.4]], 1.6, C.ver) + veil('M120,9 Q144,16 168,9 Q192,16 214,8 L214,4 Q192,11 168,5 Q144,11 120,5Z', '#0f5a4a', 0.45)) +
    l('M-4,22 Q40,30 58,14 M182,12 Q210,26 244,14', INK, 0.6);
  // rooftops waking up: a rooster and somebody's big yawn
  const wake = at(177, 40, 0.5, 0, hen(s, { col: '#ff8f4a', shock: true })) + person({ x: 73, y: 51, s: 0.36, dir: -1, skin: SKIN.wheat, top: C.teal, bottom: C.cream, front: [9, -34, 8, -44], back: [-9, -34, -8, -44], head: { mood: 'open', hairC: '#241512' } });
  const lane = r(-2, 100, 244, 84, '#e8a06c') + l(range(9, (i) => `M${2 + (i % 3) * 5},${142 + i * 4} h${8 + (i % 2) * 4}`), '#b8623e', 0.9);

  // ---- the vegetable mountain
  const cx = 126;
  const rows = [['gobhi', 79, 48, 14.4, 1.04], ['tamatar', 90.6, 58, 10.4, 1.06], ['tamatar', 98, 62, 10.4, 1.06], ['baingan', 109.6, 74, 12.2, 1.12], ['gajar', 128, 82, 8.6, 1.04], ['mirch', 141, 88, 11.6, 1.1], ['pyaz', 151, 92, 12, 1.12], ['kaddu', 164, 96, 22, 1.1], ['kaddu', 177, 104, 23, 1.2]];
  let hill = p('M70,86 C84,68 164,68 182,86 C204,106 216,140 224,184 H28 C36,140 48,106 70,86Z', '#4a2233', 4);
  rows.forEach(([kind, y, half, gap, k], n) => { const m = Math.floor((half * 2) / gap); for (let i = 0; i <= m; i++) { const x = cx - (m * gap) / 2 + i * gap, q = (x - cx) / half; hill += v(kind, x + (rand() - 0.5) * 1.6, y + q * q * 13 + (rand() - 0.5) * 1.8, k, (rand() - 0.5) * 26 + (kind === 'gajar' ? -q * 26 : 0)); } if (n === 0 || n === 2 || n === 4) hill += veil(`M${cx - half - 8},${y + 20} Q${cx},${y - 8} ${cx + half + 8},${y + 20} V${y + 26} Q${cx},${y + 3} ${cx - half - 8},${y + 26}Z`, '#2a0d22', 0.28); });
  // one aubergine has grown the seller's moustache
  hill += v('baingan', 128, 113, 1.62, -6) + at(127.6, 114.6, 1.36, -6, p('M-4.6,-2.6 q1.6,-1.6 3,-.4 M.6,-3 q1.6,-1.4 3,0', 'none', 1, '#efe6dc') + dots([[-2.8, -0.4], [2, -0.6]], 3, '#fff', 0.4) + dots([[-2.4, -0.4], [2.4, -0.6]], 1.4, INK) + p('M-.4,2.4 q2,-1 3.4,.6 q1.4,1 2.4,-.6 q.4,2.4 -2,2.8 q-2.4,.2 -3.8,-1.2 q-1.6,1.4 -4,1 q-2.2,-.6 -1.6,-2.8 q1,1.4 2.4,.6 q1.4,-1.4 3.2,-.4Z', '#efe6dc', 0.6));
  const snail = at(96, 73.6, 0.9, 0, p('M-7,1 Q-4,-1 0,0 L6,-1 Q9,-3 9,-5 Q11,-3 9.4,1 Q8,3 4,3 H-6Z', '#e8c48a', 0.9) + l('M8.6,-4 l-1,-3 M10,-4 l1.4,-2.6', INK, 0.7) + c(0, -3, 4.4, '#c9567e', 1.1) + l('M0,-3 q2,-1 1.6,1 q-2,2 -4,-.6 q0,-4 3.6,-3.8', '#7a1f4a', 0.9));

  // ---- the seller
  const kur = '#2466d6', kurD = '#173a8f';
  const body = s.form('M94,64 C84,68 78,76 76,90 L144,90 C143,78 140,68 128,63Z', kur, [veil('M118,60 C134,66 132,80 134,94 L148,94 L146,60Z', '#0c1f5a', 0.55), l('M88,74 q-2,8 -2,14 M124,72 q3,8 2,16', kurD, 1.2), p('M106,66 h9 l-1,24 h-7Z', C.gold, 0.8) + l('M110.6,68 v20', C.ver, 2, 'stroke-dasharray=".1 3"')], 2.8) + p('M101,54 h18 l2,10 q-10,8 -22,0Z', SKIN.brown[1], 1.6) + p('M99,63 Q110,72 121,62 L124,67 L111,78 L96,68Z', lite(kur, 0.35), 1.4);
  const parna = s.pat(4, 4, r(0, 0, 4, 4, '#fff3da') + r(0, 0, 2, 4, C.ver, 0, 0, INK, 'opacity=".7"') + r(0, 0, 4, 2, C.ver, 0, 0, INK, 'opacity=".7"'), 'patternTransform="rotate(24)"');
  const wrap = p('M-9.8,-4 C-16,-2 -16,8 -13,16 L-7.6,14 C-9.4,8 -9.4,2 -8.2,-2Z', parna, 1.7) + s.form('M-10.6,-4 C-14,-13 -8,-21.4 1,-21 C10,-21.4 15,-14 11,-5 C6,-10 -4,-10 -10.6,-4Z', parna, [veil('M4,-22 C10,-18 12,-10 11,-4 L16,-6 V-22Z', '#7a1230', 0.4)], 1.8) + l('M-11,-8 Q0,-17 12,-9 M-8.6,-14 Q1,-21 10.6,-14 M-10,-5.4 Q0,-12.6 11,-6.4', C.verD, 0.9);
  const old = [SKIN.brown[0], SKIN.brown[1], SKIN.brown[2]];
  const seller = (o) => head(s, { x: 110, y: 41, s: 1.16, dir: -1, light: -1, skin: old, mo: 'curl', hairC: '#efe6dc', hair: () => l('M-7.4,-2 L-7.8,3', '#efe6dc', 2.4), over: wrap, stubble: true, w: 2, ...o });
  const calm = { eyes: 'open', gaze: [0.7, 0.8], brow: 0.8, mouth: 'grin' };
  const armL = limb([[90, 72], [78, 84], [92, 88]], 10, kur, { shade: kurD, hi: '#8fb8ff' }) + palm(s, 92, 87, 1, 4, 'grip', old, 1.3);

  // ---- the scales: real weights on one side, plus his slipper
  const chain = (x, y, w, h) => l(`M${x},${y} L${x - w},${y + h} M${x},${y} L${x + w},${y + h} M${x},${y} V${y + h}`, INK, 1.7) + l(`M${x},${y} L${x - w},${y + h} M${x},${y} L${x + w},${y + h} M${x},${y} V${y + h}`, '#ffe39a', 0.7, 'stroke-dasharray="1.2 .7"');
  const pan = (x, y, w) => p(`M${x - w},${y} H${x + w} Q${x + w * 0.7},${y + 8} ${x},${y + 8} Q${x - w * 0.7},${y + 8} ${x - w},${y}Z`, '#f2b52c', 2) + veil(`M${x + 2},${y} H${x + w} Q${x + w * 0.7},${y + 8} ${x},${y + 8}Z`, '#8a4a0c', 0.5) + l(`M${x - w + 3},${y + 2.6} q3,3.4 7,3.8`, '#fff6c8', 1.1);
  const weight = (x, y, k) => p(`M${x - 3 * k},${y} L${x - 4 * k},${y - 3 * k} L${x - 2.6 * k},${y - 6.4 * k} H${x + 2.6 * k} L${x + 4 * k},${y - 3 * k} L${x + 3 * k},${y}Z`, '#5a5a78', 1.1) + l(`M${x - 2 * k},${y - 5 * k} L${x - 3 * k},${y - 3 * k}`, '#c3c3de', 0.8) + l(`M${x - 1.4 * k},${y - 6.4 * k} v${-1.6 * k} h${2.8 * k} v${1.6 * k}`, INK, 1);
  const [ax, ay, bx, by] = [140, 29, 192, 22];
  const scale = chain(ax, ay, 13, 33) + at(0, -5, 1, 0, weight(135, 67.6, 1.15) + weight(144.6, 67.6, 0.85) + p('M130,60.6 Q138,55 149,59.4 Q151,63 147,63 Q138,61.4 131,63.4 Q129,62.6 130,60.6Z', C.ver, 1.1) + l('M133,59.6 Q139,52.6 144,58.4', INK, 2.4) + l('M133,59.6 Q139,52.6 144,58.4', C.gold, 1.2) + pan(ax, 67, 15)) +
    chain(bx, by, 13, 38) + v('tamatar', 185, 57, 0.86) + v('tamatar', 199, 57, 0.86, 30) + v('tamatar', 192, 56.4, 0.9, -20) + v('tamatar', 188.6, 50.4, 0.84, 10) + v('tamatar', 196, 50.6, 0.84, -30) + pan(bx, 60, 15) +
    l(`M${ax - 3},${ay + 0.6} L${bx + 3},${by - 0.6}`, INK, 5.4) + l(`M${ax - 3},${ay + 0.6} L${bx + 3},${by - 0.6}`, '#f2b52c', 2.8) + l(`M${ax},${ay - 0.6} L${bx},${by - 1.6}`, '#fff6c8', 0.8) + dots([[ax - 2, ay + 0.4], [bx + 2, by - 0.4]], 4.4, C.ver, 1.1) + p('M164,25 L166,14 L168.6,24.6Z', C.ver, 1);
  const armR = limb([[128, 72], [150, 78], [162, 45]], 10.5, kur, { shade: kurD, hi: '#8fb8ff', side: -1 }) + limb([[161, 47], [164.4, 35]], 6.6, old[0], { cap: 'butt', shade: old[1], hi: old[2] }) + l('M156.6,44.6 L168,48.6', C.gold, 1.8);
  const fist = palm(s, 165, 35, 1.05, -78, 'grip', old, 1.3);
  const thief = at(176, 21, 0.95, 0, crow(1), p('M9,-7.6 q5,-1.4 9,2.6 q-3.6,1 -8.4,-.8Z', C.ver, 0.8), l('M9.6,-7.4 q-1.6,-1.2 -1.4,-2.4', '#3fae4a', 1.2));

  // ---- the goat has found its own shop
  const goat = (mouth = 'chew', eyes = 'open') => at(207, 105, [-1.12, 1.12], 0, s.form('M-40,20 C-34,8 -22,8 -14,16 L8,34 L10,82 H-44Z', '#fff0d8', [p('M-44,30 q12,-8 18,4 q2,16 -10,20 q-8,2 -10,-4Z', '#a5562a'), veil('M-44,50 Q-10,64 12,40 V84 H-44Z', '#a3785a', 0.6), l('M-20,24 q3,4 2,8 M-14,30 q3,4 2,8 M-24,40 q3,4 2,8', '#c79f74', 1)], 2.6), goatHead(s, { mouth, eyes }), p('M-17.6,29 H6.4 L7.6,41 L-20,41Z', '#fff0d8') + l('M-14,32 q3,4 2,8', '#c79f74', 1), l('M-18,23 Q-4,33 7,23', INK, 4.4), l('M-18,23 Q-4,33 7,23', C.ver, 2.6), l('M-18,23 Q-4,33 7,23', C.gold, 1, 'stroke-dasharray=".1 2.4"'), p('M-7,29 h6 l1.6,6 h-9.2Z', C.gold, 1.1), c(-4, 36, 1.4, C.verD, 0.5));
  const munch = v('dhaniya', 183, 114, 0.95, -100);

  // ---- the lady who always wants a little more
  const ch = '#8d55d8', chD = '#5b2c9c';
  const bloom = s.pat(9, 9, r(0, 0, 9, 9, ch) + dots([[2.2, 1.2], [2.2, 3.4], [1.1, 2.3], [3.3, 2.3]], 1.4, '#ffd7f0') + c(2.2, 2.3, 0.6, C.gold) + dots([[6.6, 5.6], [6.6, 7.8], [5.5, 6.7], [7.7, 6.7]], 1.4, C.gold) + c(6.6, 6.7, 0.6, C.ver) + c(6.4, 1.8, 0.4, '#fff') + c(1.8, 6.8, 0.4, '#fff'));
  const lady = s.form('M36,98 C24,106 16,124 12,184 L92,184 C92,150 88,120 74,104Z', bloom, [veil('M66,96 C80,116 82,150 80,184 L98,184 V96Z', '#2a0d4a', 0.5), l('M30,118 q-7,24 -8,60 M44,122 q-3,26 -2,58', chD, 1.3), l('M27,120 q-7,24 -8,56', '#e0bfff', 1)], 3.4);
  const wrapHead = p('M10.8,-6 C11,-15 4,-19 -2,-18.6 C-11.6,-18 -15.4,-10 -15,0 C-14.8,8 -17,13 -20,19 C-14,27 -2,28 9,17 C-3,17 -7.6,10 -8,2 C-8.6,-6 -5,-13 2.4,-13.2 C6.6,-13.2 9.4,-9.6 10.8,-6Z', bloom, 2.2) + veil('M-9,-14 C-14,-6 -11,8 -16,20 L-10,22 C-7,10 -12,-2 -7,-12Z', '#2a0d4a', 0.4) + l('M10.4,-7 C8.4,-11.4 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,10 -3,16.6 7,17', C.gold, 2) + l('M10.4,-7 C8.4,-11.4 6.4,-13 2.4,-13 C-5,-12.8 -8.4,-6 -7.8,2 C-7.2,10 -3,16.6 7,17', C.ver, 0.8, 'stroke-dasharray=".1 2"') + l('M-3,-16.6 Q-9,-13 -10.8,-4', '#e0bfff', 0.9);
  const grey = (h) => p('M-7.6,3 C-9,-6 -6,-14.6 1,-15 C8,-15 11,-9 10,-4 C8,-8 5,-10.6 2,-11 C-3,-9 -6,-4 -7.6,3Z', h, 0.8) + l('M-5,-7 Q-2,-11.6 2,-12.8 M8.4,-8 Q6,-11 3.4,-12.6', '#fff', 0.7);
  const glasses = l('M2,-.4 h1.6 M-4.4,-1 L-8,-2.4', INK, 1.2) + c(-1.2, -0.2, 3.9, 'none', 1.3) + c(6.8, -0.4, 3.5, 'none', 1.3) + l('M-3,-2 l1.6,-1.4 M5.2,-2.2 l1.4,-1.2', '#fff', 0.7);
  const aunty = (o) => head(s, { x: 53, y: 80, s: 1.26, dir: 1, light: -1, skin: SKIN.wheat, fem: true, eyes: 'open', gaze: [0.7, -0.7], brow: 1.2, mouth: 'lipgrin', hairC: '#b9b0b4', hair: grey, over: wrapHead, face: glasses, w: 2, tilt: -8, ...o });
  const armA = limb([[70, 116], [84, 134], [87, 114]], 12, ch, { shade: chD, hi: '#d9b8ff', side: 1 }) + limb([[86, 116], [89, 100]], 7.6, SKIN.wheat[0], { cap: 'butt', shade: SKIN.wheat[1], hi: SKIN.wheat[2] }) + l('M81,113 L93,115', C.gold, 2.2) + l('M84,109.6 q3,2 7,1.4 M84.6,106.8 q3,2 6.6,1.4', INK, 2.4) + l('M84,109.6 q3,2 7,1.4 M84.6,106.8 q3,2 6.6,1.4', C.par, 1.4) + palm(s, 89.4, 99.6, 1.2, -72, 'pinch', SKIN.wheat, 1.3);
  const bag = v('gajar', 34, 142, 1.1, 168) + v('dhaniya', 49, 136, 0.9, 12) + p('M36,142 q-2,-12 2,-18 q3,-4 5,0 q3,8 0,18Z', '#fffaf0', 1.1) + l('M38,132 h3 M39,136 h3', '#d9b98c', 0.7) + s.form('M26,140 h32 l3,34 h-38Z', C.mar, [p(range(6, (i) => `M${24 + i * 7},138 h3.4 v40 h-3.4Z`), C.ver), p('M20,148 h44 v9 h-44Z', C.cream, 0.7), range(5, (i) => c(28 + i * 7, 152.5, 2.4, [C.par, C.rani][i % 2], 0.6)), veil('M50,138 h14 v40 h-10Z', '#7a1230', 0.4)], 2) + l('M30,141 q12,-20 24,0', INK, 3.6) + l('M30,141 q12,-20 24,0', C.ver, 2);

  const back = [sky, wake, lane, left, right, cover, body, armL], upper = [armR, scale, fist, thief], front = [hill, snail];
  if (!joke) return [[...back, seller(calm), upper, front, goat(), munch, lady, bag, aunty({}), armA]];

  // ---- the joke: "a little free dhaniya, please" brings down all the dhaniya in the city, and then she asks for two chillies
  const money = c(13, -1, 7, C.gold, 1.6) + c(13, -1, 4.8, 'none', 0.8, C.marD) + p('M13,-4 l1,2 l2.2,.2 l-1.6,1.6 l.4,2.2 l-2,-1.2 l-2,1.2 l.4,-2.2 l-1.6,-1.6 l2.2,-.2Z', C.marD) + l('M6,6 L20,-8', INK, 4.4) + l('M6,6 L20,-8', C.ver, 2.6);
  const askOne = at(60, 25, 1, 0, bubble(56, 36, -2, 34, v('dhaniya', -11, -2, 1.5, 8), money));
  const long = (x, rot) => at(x, 0, 1.25, rot, p('M-2.6,-7 Q0,-9 2.8,-7 C4.4,0 2,7 -2.6,11 C-2,6 -4.4,-1 -2.6,-7Z', '#3fae4a', 1.2), p('M1,-8 Q2.4,-7.8 2.8,-7 C4.4,0 2,7 -2.6,11 C1,5 2,-1 1,-8Z', '#1c7a36'), l('M-1.6,-5 Q-2.2,-1 -1.4,2', '#c8f59a', 0.9), p('M-3,-6.6 Q0,-9.8 3.2,-6.8 L1,-9 L2,-13 L-.4,-13 L-1,-9Z', '#7ccf4a', 0.9));
  const askTwo = at(60, 25, 1, 0, bubble(56, 38, -2, 34, long(-10, 12), long(9, -10)));
  const spots = [];
  for (let j = 0; j < 11; j++) { const y = 66 + j * 11.4, half = 46 + j * 8.5, m = Math.round(half / 8); for (let i = 0; i <= m; i++) { const q = (i / m) * 2 - 1; spots.push([126 + q * half + (rand() - 0.5) * 5, y + q * q * 12 + (rand() - 0.5) * 4, (rand() - 0.5) * 70]); } }
  const rain = spots.filter(([x]) => x > 66).map(([x, y, a]) => mv('rain', f1(1.25 + ((165 - y) / 100) * 0.75 + rand() * 0.12), v('dhaniya', x, y, 1.5, a)));
  const late = (t, x, y, k, a) => mv('rain', t, v('dhaniya', x, y, k, a));
  return [[...back, mv('off', 1, seller(calm)), mv('off', 1.55, mv('on', 1, seller({ eyes: 'half', gaze: [0.6, 0.9], brow: -1.4, mouth: 'flat' }))), mv('on', 1.55, seller({ eyes: 'wide', gaze: [0.2, -0.2], brow: 2.4, mouth: 'flat' })), upper, late(1.75, 184, 52, 1.1, 20), late(1.85, 199, 53, 1.1, -30), late(1.95, 192, 46, 1.1, 0), late(1.9, 135, 57, 1, 24), late(2, 146, 57, 1, -24), front, rain, mv('off', 1.7, goat(), munch), mv('on', 1.7, goat('grin', 'happy')),
    late(1.95, 217, 126, 1.5, 30), late(2, 196, 142, 1.5, -20), late(2.05, 228, 118, 1.5, 70), late(2.05, 203, 126, 1.3, -80), late(2.1, 212, 86, 1.2, 14), late(2.05, 111, 17, 1.5, -14), mv('on', 2.1, drop(86, 40, 1.2, 0)),
    lady, bag, aunty({}), mv('ask', 0.1, mv('ask', 2.1, armA)), late(2, 36, 62, 1.3, -24), mv('off', 1.25, mv('pop', 0.45, askOne)), mv('pop', 2.18, askTwo)],
    `.rain{animation:rain .38s cubic-bezier(.5,0,.9,.6) both}@keyframes rain{0%{transform:translateY(-200px)}78%{transform:none}89%{transform:translateY(-3px)}100%{transform:none}}
    .ask{transform-origin:70px 118px;animation:ask .24s 2 ease-in-out both}@keyframes ask{50%{transform:rotate(-6deg)}}`];
}
paint('faisalabad-jhang-bazaar', jhang);

// ---------- Chiniot Bazaar: a carved wedding bed goes home on four heads, with grandfather still asleep in it ----------
function chiniot(s, joke) {
  const rand = rng(13);
  const W = '#8f3f1f', WD = '#54200f', WL = '#d9813f', BR = '#ffd34d';
  // ---- marigold evening sky with pink cotton clouds
  const cloud = s.sym('cloud', () => p('M0,0 C-8,0 -9,-8 -1,-8.6 C-1,-16 10,-18 13,-11 C18,-18 29,-14 27,-7 C35,-8 37,0 29,.4Z', '#ffb9b0', 1, '#b8457a') + l('M3,-3 C0,-6 5,-9 7,-5.6 M14,-3 C10,-8 17,-12 19,-7 M24,-2.4 C21,-6 27,-7.6 28,-4', '#f0708f', 1.1) + l('M3,-11.4 Q6,-14.6 10,-12.6 M16,-11.6 Q20,-14.6 24,-11.6', '#fff', 1));
  let sky = r(0, 0, 240, 70, s.lin([[0, '#ff8a2f'], [0.45, '#ffbf3f'], [1, '#fff0a0']])) + s.put(cloud, 6, 26, 0.9) + s.put(cloud, 108, 17, 0.72) + s.put(cloud, 206, 21, 1) + bird(98, 10, 0.7, '#8a2f4a') + bird(106, 7, 0.5, '#8a2f4a') + bird(92, 15, 0.5, '#8a2f4a') + kite(196, 10, 0.55, C.cob, C.cream, 20) + kite(24, 9, 0.6, C.rani, C.par, -22);
  // ---- upper floors
  const house = (x, y, w, col, seed, floors = 2) => {
    const q = rng(seed), n = Math.floor((w - 3) / 9);
    let lit = '', shut = '';
    for (let j = 0; j < floors; j++) for (let i = 0; i < n; i++) { const d = `M${x + 3 + i * 9},${y + 16 + j * 15} v-7 a3,3 0 0 1 6,0 v7Z`; if (q() > 0.45) lit += d; else shut += d; }
    return r(x, y, w, 70 - y, col, 1.4) + veil(`M${x + w * 0.62},${y} h${w * 0.38} v${70 - y} h${-w * 0.38}Z`, '#1c0f3a', 0.3) + p(shut, dark(col, 0.55), 0.8) + p(lit, '#ffe27a', 0.8) + r(x - 1.4, y - 2, w + 2.8, 3.6, lite(col, 0.45), 1) + dots(list(Math.floor(w / 4), (i) => [x + 2 + i * 4, y + 3]), 1.4, lite(col, 0.45));
  };
  sky += house(-4, 34, 32, '#2a8f98', 1) + house(28, 42, 30, '#c7508e', 2) + house(58, 32, 36, '#3b6fd0', 3, 1) + house(94, 40, 34, '#2f9c74', 4, 1) + house(128, 34, 38, '#7a58c4', 7, 1) + house(166, 42, 30, '#c7508e', 6, 1) + house(196, 32, 46, '#2a8f98', 9);
  sky += r(104, 34, 9, 6, '#2f86d6', 0.8, 1) + r(140, 27, 8, 7, '#2f86d6', 0.8, 1) + l('M182,42 v-9 M178,34 h8 M179.4,36.6 h5.4', INK, 0.9);

  // ---- furniture shops at street level
  const wall = s.pat(10, 6, r(0, 0, 10, 6, '#e9a45e') + l('M0,3 H10 M0,0 H10 M5,0 V3 M0,3 V6', '#b86a38', 0.5));
  let shops = r(0, 66, 240, 62, wall, 1.4) + r(0, 66, 240, 3.6, '#fff0cf', 1);
  // each shop: a dark room with a lit back wall, a rolled-up shutter and a striped shade
  const bay = (x, w, back, a, b) => r(x, 74, w, 54, back, 1.6) + r(x + 1, 88, w - 2, 30, mix(back, '#ff9a3c', 0.3)) + r(x, 74, w, 5, '#a9b4c8', 1) + l(`M${x + 1},75.6 h${w - 2} M${x + 1},77.4 h${w - 2}`, '#6d7894', 0.6) + s.put(s.sym(`shade${a}`, () => p(range(5, (i) => `M${-20 + i * 8},0 h4 l-.6,9 q-2,2.6 -4,0Z`), a, 0.7) + p(range(5, (i) => `M${-16 + i * 8},0 h4 l.6,9 q-2.6,2.6 -4.6,0Z`), b, 0.7)), x + w / 2, 77, [w / 38, 1]);
  const chair = s.sym('chair', () => l('M-5,0 V-9 M5,0 V-9', INK, 3) + p('M-6,-9 V-20 Q-6,-26 0,-27 Q6,-26 6,-20 V-9Z', W, 1.3) + p('M-3.4,-11 V-19 Q-3,-23 0,-23.4 Q3,-23 3.4,-19 V-11Z', C.ver, 0.7) + l('M0,-22 V-12 M-3,-17 H3', BR, 0.7) + p('M-7,-9.6 h14 v3.4 h-14Z', WL, 1) + p('M-6,-11.6 q6,-2.4 12,0 v2.4 h-12Z', C.gold, 0.8) + l('M-5,0 V-6 M5,0 V-6', WL, 1.4));
  const stool = s.sym('stool', () => p('M-7,-8 h14 v2.6 h-14Z', WL, 1) + l('M-5,-5 L-6,0 M5,-5 L6,0', INK, 2.6) + l('M-5,-5 L-6,0 M5,-5 L6,0', W, 1.2) + dots([[-4, -6.7], [0, -6.7], [4, -6.7]], 1.2, BR));
  const mirror = (x, y, k) => at(x, y, k, 0, p('M-7,10 V-4 Q-7,-12 0,-14 Q7,-12 7,-4 V10Z', W, 1.4) + p('M-4.4,7.6 V-3 Q-4,-8.6 0,-10 Q4,-8.6 4.4,-3 V7.6Z', '#bfeaf2', 0.8) + l('M-2.6,4 L2,-5 M0,5.6 L3.4,-1', '#fff', 1) + dots([[-5.7, 6], [-5.7, 1], [-5.7, -4], [5.7, 6], [5.7, 1], [5.7, -4], [0, -12]], 1.2, BR));
  shops += bay(2, 32, '#5a2340', C.par, C.cream) + bay(40, 34, '#3f2a63', C.ver, C.gold) + bay(80, 36, '#5a2340', C.cob, C.cream) + bay(122, 36, '#26506a', C.rani, C.cream) + bay(164, 32, '#5a2340', C.ver, C.gold) + bay(202, 36, '#3f2a63', C.par, C.cream);
  // (only what shows between the porters)
  shops += s.use(chair, 12, 126) + s.use(chair, 26, 126) + mirror(50, 96, 1) + mirror(65, 98, 0.8) + s.use(stool, 66, 126) + s.use(chair, 90, 126) + s.put(chair, 109, 126, [-1, 1]) + mirror(131, 96, 0.9) + s.use(stool, 147, 113) + s.put(chair, 173, 126, 1) + s.put(chair, 189, 126, [-1, 1]) + mirror(181, 92, 0.8) + s.use(chair, 214, 126) + s.use(stool, 230, 126);
  shops += mirror(18, 100, 0.8) + mirror(226, 100, 0.8);
  // ---- street with long shadows and curls of planed wood
  const curl = s.sym('curl', () => l('M0,0 q3,-3 5,0 q0,3 -3,2 q-1,-2 1,-2', '#ffe2a8', 1.2));
  let road = r(-2, 126, 244, 56, s.lin([[0, '#e08a4f'], [1, '#b8563f']])) + r(-2, 125, 244, 3, '#fff0cf', 1) + l(range(9, () => `M${rand() * 230},${132 + rand() * 14} h${6 + rand() * 8}`), '#a34a38', 0.9) + range(4, (i) => e(74 + i * 42, 136, 20, 3, '#5a1f3a', 0, INK, 0, 'opacity=".45"')) + range(10, (i) => s.put(curl, 8 + ((i * 53) % 226), 131 + ((i * 11) % 13), 0.8 + (i % 3) * 0.15, i * 40));

  // ---- the bed. Boards are drawn from the front, then leaned back into the picture
  const lean = (x, y, ...kids) => `<g transform="matrix(.66 -.4 0 1 ${x} ${y})">${kids.flat(9).join('')}</g>`;
  const bloom1 = bloom(s, C.ver, BR, C.cream), bloom2 = bloom(s, C.teal, C.cream, BR);
  const peacock = p('M0,0 C-5,-3 -5,-10 -1,-12 C-2,-16 2,-18 4,-15.6 L6.4,-14.6 L4,-13.6 C5,-9 6,-3 0,0Z', C.teal, 0.8) + p('M-1,-1 C-8,2 -12,10 -10,17 C-4,14 1,8 1,0Z', C.par, 0.8) + dots([[-7, 12], [-4.6, 8], [-2, 4]], 2.4, BR, 0.4) + l('M2,-17 l-.6,-3 M3.4,-17 l.8,-2.6', INK, 0.7) + c(3, -14.6, 0.5, '#fff');
  const post = (x, y1, y2, k = 1) => p(`M${x - 3.6 * k},${y2} V${y1 + 6} H${x + 3.6 * k} V${y2}Z`, W, 1.8) + l(`M${x - 1.6 * k},${y1 + 8} V${y2 - 2}`, WL, 1.2) + p(range(3, (i) => { const y = y1 + 11 + i * ((y2 - y1 - 16) / 3); return `M${x - 4.6 * k},${y} h${9.2 * k} v3 h${-9.2 * k}Z`; }), BR, 0.8) + c(x, y1 + 2.6, 4.2 * k, W, 1.6) + c(x - 1.2 * k, y1 + 1.4, 1.3 * k, WL) + c(x, y1 - 2.6, 1.8 * k, BR, 1);
  const headboard = lean(46, 74, s.form('M0,0 V-36 C0,-44 6,-42 8,-47 C12,-44 16,-49 18,-55 Q25,-66 32,-55 C34,-49 38,-44 42,-47 C44,-42 50,-44 50,-36 V0Z', W, [veil('M36,-70 H52 V4 H36Z', WD, 0.5), l('M4,0 V-35 C4,-40 9,-39 11,-43 C15,-41 19,-47 21,-52 Q25,-58 29,-52 C31,-47 35,-41 39,-43 C41,-39 46,-40 46,-35 V0', BR, 1.3), p(arch(8, -38, 34, 40), WD, 1), range(4, (i) => l(`M${13 + i * 8},0 V-34`, W, 1.6)), at(17, -13, 0.95, 0, peacock), at(33, -13, [-0.95, 0.95], 0, peacock), s.put(bloom1, 25, -45, 0.72), s.put(bloom1, 25, -24, 0.4), dots([[6, -30], [6, -22], [44, -30], [44, -22], [12, -40], [38, -40], [25, -57]], 2.2, BR, 0.5)], 3));
  const footboard = lean(172, 86, s.form('M0,6 V-28 Q10,-29 14,-35 Q25,-44 36,-35 Q40,-29 50,-28 V6Z', W, [l('M4,4 V-24.6 Q12,-26 16,-31.4 Q25,-39 34,-31.4 Q38,-26 46,-24.6 V4', BR, 1.3), p('M9,-3 V-20 H41 V-3Z', WD, 0.9), s.put(bloom2, 25, -11.6, 0.62), p('M12,-11.6 l4,-5 l4,5 l-4,5Z M30,-11.6 l4,-5 l4,5 l-4,5Z', BR, 0.6), s.put(bloom1, 25, -31, 0.34), veil('M0,-4 H50 V8 H0Z', WD, 0.5)], 3));
  const rail = s.form('M44,74 H174 V86 Q167,84 160,88 Q153,92 146,88 Q139,84 132,88 Q121,96 109,96 Q97,96 86,88 Q79,84 72,88 Q65,92 58,88 Q51,84 44,86Z', W, [r(44, 74, 132, 2, WL), l('M46,78 H172', BR, 0.9), veil('M44,85 H176 V98 H44Z', WD, 0.5), s.put(bloom1, 109, 86.6, 0.56), range(4, (i) => p(`M${54 + i * 11},82.4 l4,-2.8 l4,2.8 l-4,2.8Z M${125 + i * 11},82.4 l4,-2.8 l4,2.8 l-4,2.8Z`, i % 2 ? C.teal : BR, 0.6)), l('M97,88 q-8,2 -11,-3 M121,88 q8,2 11,-3', BR, 1)], 2.8);

  // ---- grandfather, two pillows, a ralli quilt and his table fan
  const pil = (x, y, k, col, rot) => at(x, y, k, rot, s.form('M-12,-8 Q0,-10 12,-8 Q14,0 12,8 Q0,10 -12,8 Q-14,0 -12,-8Z', col, [veil('M-12,2 Q0,9 13,-2 V10 H-13Z', '#7a2f63', 0.25), l('M-8,-5 q3,2 2,5 M8,-5 q-3,2 -2,5', '#fff', 0.9), l('M-10,-6.6 Q0,-8.4 10,-6.6 M-10,6.6 Q0,8.4 10,6.6', C.rani, 1, 'stroke-dasharray="1.6 1.4"')], 1.8));
  const ralli = s.pat(12, 12, r(0, 0, 12, 12, C.rani) + p('M0,0 H6 V6Z M12,12 H6 V6Z', C.gold) + p('M6,0 H12 V6Z', C.teal) + p('M0,6 V12 H6Z', C.par) + p('M6,3 L9,6 L6,9 L3,6Z', C.cream, 0.4) + c(6, 6, 1, C.ver) + l('M0,0 H12 M0,0 V12', C.cream, 0.7, 'stroke-dasharray="1 1.2"'));
  const sleep = (o = {}) => head(s, { x: 89, y: 43, s: 0.98, dir: 1, light: -1, skin: SKIN.wheat, eyes: 'shut', brow: 0.6, mouth: 'o', tilt: -16, hairC: '#f4ece2', mo: 'thick', w: 2, hair: (h) => HAIR.topi(h, C.cream, C.par), over: '', under: '', face: p('M-8.4,3 C-7,9 -4,8 -1.4,8.6 C0,12 6,12.4 7.6,8.6 L10,5 C11,14 6,22 1,23 C-5,21 -9,12 -8.4,3Z', '#f4ece2', 1.2) + e(3.6, 9.6, 2.2, 2.4, '#5d1018', 0.9) + l('M-5,9 q0,6 4,10 M3,14 v6 M8,10 q0,4 -3,8', '#cbbdb2', 0.8) + p('M3.6,5.4 Q7,4.8 8.8,8.4 Q9,10.4 7.4,9.6 Q5.4,8 3.8,8 Q1.6,8.2 -.4,10 Q-2,10.6 -1.6,8.4 Q0,5 3.6,5.4Z', '#f4ece2', 0.8), ...o });
  const foot = (x, y, a) => at(x, y, 1, a, p('M-4,8 V-1 C-5,-5 -4,-7 -2,-7 L3,-7 C5,-6 5,-3 4,0 V8Z', SKIN.wheat[0], 1.4) + p('M-4.4,-6 a1.9,2 0 1 1 3.6,-1.4 a1.5,1.7 0 0 1 2.6,.2 a1.3,1.5 0 0 1 2.2,.6 a1.2,1.3 0 0 1 1.4,1.6 q-4,-2 -9.8,-1Z', SKIN.wheat[0], 1.1) + l('M-2,0 q2,2 4,0', SKIN.wheat[1], 0.9));
  const fan = at(152, 33, 1, 0, p('M-7,18 h14 l2,4 h-18Z', C.ver, 1.4), l('M0,18 V8', INK, 4), l('M0,18 V8', '#dfe6f2', 1.8), e(1.4, -1, 9.6, 11.6, '#14606e', 1.8), range(3, (i) => `<path transform="rotate(${i * 120 + 20})" d="M0,0 C-4,-3 -4,-9 0,-9.6 C4,-9 3,-4 0,0Z" fill="#7fe0ea" stroke-width=".8"/>`), l('M-8,-1 H11 M1.4,-12.4 V10.4 M-5.4,-9 L8.2,7 M8.2,-9 L-5.4,7', '#fff', 0.5), e(1.4, -1, 5.6, 6.8, 'none', 0.6, '#fff'), c(1.4, -1, 2.2, C.gold, 0.9)) + l('M120,31 q4,-2 8,0 t8,0 M118,37 q4,-2 8,0 t9,0 M122,25 q4,-2 7,0 t7,0', '#fff', 1.3);
  const dream = (cls = '') => at(104, 43, 1, 0, g(cls, c(5, 1, 5.2, '#d8f6ff', 1, INK, 'fill-opacity=".8"'), l('M2,-1 q1,-2 3,-2', '#fff', 1.2)));
  const parrot = at(78, 5, 0.9, 0, p('M-2,8 q-4,6 -3,12 l3,-1 q2,-6 3,-10Z', C.parD, 0.9), p('M-4,8 C-6,2 -4,-5 0,-6 C5,-6 5,-1 4,2 C5,7 1,10 -4,8Z', '#4fc24a', 1.3), p('M-3.6,7 C-4.6,2 -2,-1 0,0 C1,4 -1,8 -3.6,7Z', C.parD, 0.7), p('M3.4,-4.4 q4,0 3,4 q-1.6,-.6 -3.4,-.6Z', C.ver, 0.9), l('M-3,-1.4 Q0,.4 4,-.6', C.rani, 1.1), c(1.8, -3, 1, '#fff', 0.4), c(2, -3, 0.45, INK));
  const mattress = p('M48,74 L82,53 H206 L172,74Z', '#fff3da', 1.6) + veil('M48,74 L56,69 H180 L172,74Z', '#c79f74', 0.6);
  const quilt = s.form('M99,66 C102,54 108,48 118,45 C128,42 136,50 146,52 C158,54 166,48 174,42 L190,40 C190,50 184,60 176,68 L172,80 Q166,77 160,80 Q154,83 148,80 Q142,77 136,80 Q130,83 124,80 Q118,77 112,80 Q106,83 101,80 Q97,74 99,66Z', ralli, [veil('M88,72 C110,64 150,70 178,58 L176,84 H88Z', '#2a0d3a', 0.38), l('M112,48 q6,8 2,20 M132,52 q4,8 0,18 M160,54 q0,8 -4,16', '#8f1f5a', 1.1), l('M104,58 Q110,49 120,48', '#fff', 1.4, 'opacity=".7"')], 2.4) + l('M101,78 Q106,81 112,78 Q118,75 124,78 Q130,81 136,78 Q142,75 148,78 Q154,81 160,78 Q166,75 171,78', C.gold, 1.1);
  const arm = limb([[100, 62], [109, 70], [120, 59]], 7, C.par, { shade: C.parD, hi: '#8fe0a0' }) + palm(s, 120, 59, 0.72, -20, 'open', SKIN.wheat, 1.7);

  // ---- four porters, and a small helper who cannot reach
  const pad = s.sym('pad', () => p('M-7,-12.6 Q0,-17 8,-12.6 Q9,-9.4 7,-9 Q0,-12.4 -6.4,-9 Q-8.4,-9.6 -7,-12.6Z', C.ver, 1.4) + l('M-4,-13 l2,3 M1,-14 l.6,3 M5,-13 l-.6,3', C.gold, 0.9));
  const up = { front: [13, -52, 9.6, -66, 'grip', -88], back: [-13, -52, -9.6, -66, 'grip', -88] };
  const CREW = [
    { x: 62, top: C.mar, bottom: C.cream, skin: SKIN.brown, walk: 3, scarf: C.ver, head: { mo: 'thick', hair: 'side', eyes: 'open', gaze: [0.8, -0.4], mouth: 'grit' } },
    { x: 104, top: '#f7ead0', bottom: '#d8c39a', skin: SKIN.tan, walk: -3, vest: C.cob, head: { mo: 'curl', hair: 'side', eyes: 'happy', mouth: 'grin' } },
    { x: 152, top: C.teal, bottom: C.cream, skin: SKIN.wheat, walk: 3, head: { hair: 'side', eyes: 'half', gaze: [0.2, 0.6], mouth: 'wry', stubble: true } },
  ];
  const porter = (o) => figure(s, { y: 135, k: 0.8, light: -1, ...up, ...o, w: 2.3, head: { hairC: '#241512', ...o.head, over: s.use(pad) }, turn: joke && o.x < 150 && [1.4, { eyes: 'wide', gaze: [0.3, -0.6], brow: 2.4, mouth: 'grit', mo: undefined }], over: joke ? mv('on', 1.4, drop(-13, -56, 1.1, 0), drop(14, -58, 1.1, 0)) : '' });
  const far = person({ x: 84, y: 131, s: 1.02, skin: SKIN.brown, top: '#8a5ab8', bottom: '#cbb8e0', walk: 2, front: [7, -40, 5, -46], back: [-7, -40, -5, -46], head: { mo: true, mood: 'flat' } }) + person({ x: 174, y: 131, s: 1.02, skin: SKIN.tan, top: '#c25a86', bottom: '#e8c0d0', walk: 2, front: [7, -40, 5, -46], back: [-7, -40, -5, -46], head: { hair: 'cap', hat: C.par, mood: 'open' } });
  const kid = figure(s, { x: 129, y: 136, k: 0.56, light: -1, skin: SKIN.wheat, top: C.gold, bottom: C.cob, walk: 2, w: 2.6, front: [12, -46, 9, -40, 'grip', -60], back: [-12, -52, -10, -68, 'open', -88], hold: l('M1,0 L3,-6', '#fff3da', 1.6) + p('M0,-5 L1.4,-15 Q4,-18 6.6,-15 L6,-5Z', C.par, 1.2) + l('M2.6,-14 l.4,7', '#d8ffd8', 1), head: { hair: 'fringe', eyes: 'happy', mouth: 'grin', hairC: '#2a1712', s: 0.8, y: -54 } });
  // the carpenter keeps working
  const carver = person({ x: 200, y: 133, s: 0.9, dir: -1, skin: SKIN.tan, top: C.par, bottom: C.cream, vest: C.verD, front: [9, -22, 12, -18], back: [-8, -22, 2, -16], head: { hair: 'topi', hat: C.cream, mo: true, mood: 'smile' }, hold: l('M-4,-1 L6,4', INK, 2.6) + l('M-4,-1 L6,4', C.gold, 1.4) }) + p('M176,122 h22 v3 h-22Z', WL, 1.3) + l('M179,125 l-1.6,8 M195,125 l1.6,8', INK, 2.6) + p('M180,122 q1,-6 6,-5 q5,-3 8,5Z', '#ffe2a8', 1) + l('M183,119 q3,-2 6,0', W, 0.8);
  const cord = l('M154,54 C178,62 212,58 214,92 C215,118 222,130 236,137', INK, 1.4);

  const chest = p('M84,62 C88,54 100,54 108,58 L106,76 H84Z', C.par, 2) + l('M92,60 q-2,6 -1,12', C.parD, 1);
  // carved railing of the shop in front
  const plank = r(-2, 150, 244, 34, W, 2.4) + r(-2, 152, 244, 2.4, WL) + l('M-2,157 H242 M-2,176 H242', BR, 1) + range(6, (i) => s.put(i % 2 ? bloom2 : bloom1, 20 + i * 40, 166.6, 0.74)) + p(range(6, (i) => `M${34 + i * 40},166.6 l6,-5 l6,5 l-6,5Z`), BR, 0.8) + p(range(6, (i) => `M${37 + i * 40},166.6 l3,-2.5 l3,2.5 l-3,2.5Z`), C.ver);
  const bed = (guests = '', feet = '', bubbleOf) => [post(80, 8, 56, 0.86), headboard, parrot, mattress, pil(74, 58, 1.05, '#fff6e6', -40), pil(82, 60, 0.95, '#ffd0e0', -28), fan, guests, chest, sleep(), foot(181, 38, 8), foot(190, 36, 16), feet, rail, quilt, arm, dream(bubbleOf), post(207, 34, 70, 0.86), footboard, post(46, 27, 94), post(173, 47, 94)];
  const back = [sky, shops, road, cord, far];
  if (!joke) return [[back, bed(), kid, CREW.map(porter), carver, plank]];

  // ---- the joke: a conductor jumps on, and the bed turns into the fullest bus in town
  const rider = (t, x, y, o) => mv('jump', t, figure(s, { x, y, k: 0.68, w: 2.4, legs: false, ...o }));
  const guests = [
    rider(0.75, 112, 58, { skin: SKIN.wheat, top: C.rani, front: [12, -28, 13, -18], back: [-12, -50, -9, -64, 'grip', -88], hold: p('M-5,3 h11 l1.4,13 h-13.8Z', C.gold, 2) + l('M-3,3 q3.4,-8 7,0', INK, 1.6) + dots([[-1, 9], [3, 9]], 2.4, C.ver), head: { fem: true, hair: parting, over: veilOver(C.teal), mouth: 'lipgrin', hairC: '#2a1712' } }),
    rider(1, 128, 57, { skin: SKIN.brown, top: C.cob, front: [12, -50, 9, -64, 'grip', -88], back: [-11, -30, -8, -20], head: { hair: 'short', eyes: 'happy', mouth: 'grin', mo: 'thin' } }),
    rider(1.25, 143, 58, { skin: SKIN.tan, top: '#fff3da', scarf: C.mar, front: [12, -50, 9, -64, 'grip', -88], back: [-12, -28, -10, -16], holdBack: '', head: { hair: 'side', eyes: 'wide', gaze: [0.3, 0.9], brow: 2, mouth: 'o', face: c(-1.2, -0.2, 3.9, 'none', 1.4) + c(6.8, -0.4, 3.5, 'none', 1.4) } }),
    mv('jump', 1.5, figure(s, { x: 61, y: 36, k: 0.46, w: 2.8, legs: false, skin: SKIN.wheat, top: C.ver, front: [13, -50, 14, -66, 'open', -80], back: [-13, -50, -14, -66, 'open', -100], head: { hair: 'fringe', eyes: 'happy', mouth: 'grin', hairC: '#2a1712', s: 0.74, y: -54 } })),
  ];
  const more = mv('pop', 1.75, foot(172, 41, -8)) + mv('pop', 1.85, foot(199, 34, 24));
  const caller = mv('jump', 0.4, figure(s, { x: 213, y: 108, k: 0.92, lean: 16, skin: SKIN.tan, top: '#3f8fd8', bottom: C.cream, vest: C.verD, walk: 2, w: 2.2, back: [-12, -46, -9, -58, 'grip', -60], front: [15, -46, 22, -58, 'open', -46], head: { hair: 'cap', hairC: '#241512', mo: 'thick', eyes: 'open', gaze: [0.8, 0], mouth: 'shout', brow: 0.8, hair: (h) => HAIR.side(h) + p('M-10,-4 C-11,-14 -7,-19 1,-19 C8,-19 11,-14 10.6,-7 L17,-4.6 Q17,-2.6 13,-3 Q2,-9.6 -10,-4Z', C.par, 1.6) + l('M-9,-7 Q1,-12.6 10.4,-8', C.gold, 1.4) } }));
  const bus = at(0, 1, 1, 0, p('M-15,8 V-8 Q-15,-12 -11,-12 H11 Q15,-12 15,-8 V8Z', C.ver, 1.8), p('M-15,-1 H15 V3 H-15Z', C.gold, 0.7), p('M-12,-9 h7 v6 h-7Z M-3.4,-9 h7 v6 h-7Z M5.2,-9 h7 v6 h-7Z', '#8fe0ff', 0.9), l('M-13,1 H13', C.par, 1.4, 'stroke-dasharray=".1 2.6"'), c(-8, 8, 3.6, '#2a2a3c', 1.4) + c(8, 8, 3.6, '#2a2a3c', 1.4) + c(-8, 8, 1.2, C.cream) + c(8, 8, 1.2, C.cream), l('M-9,-14 h6 M0,-14 h7', INK, 2.6), l('M-9,-14 h6 M0,-14 h7', C.mar, 1.4));
  return [[back, mv('sag', undefined, bed(guests, more, 'class="snore"'), caller), kid, mv('squash', undefined, CREW.map(porter)), carver, plank, mv('pop', 2.1, at(206, 24, 1, 0, bubble(52, 38, 16, 27, bus)))],
    `.jump{animation:jump .36s cubic-bezier(.3,0,.8,1) both}@keyframes jump{0%{transform:translateY(-130px)}70%{transform:translateY(2px)}85%{transform:translateY(-3px)}100%{transform:none}}
    .sag{animation:sag 1.6s .75s both}@keyframes sag{0%{transform:none}14%{transform:translateY(2.4px)}32%{transform:translateY(1.4px)}38%{transform:translateY(4px)}54%{transform:translateY(3px)}60%{transform:translateY(5.6px)}84%{transform:translateY(5px)}90%{transform:translateY(7.6px)}100%{transform:translateY(7px)}}
    .squash{transform-origin:110px 136px;animation:squash 1.6s .75s both}@keyframes squash{0%{transform:none}14%{transform:scaleY(.955)}32%{transform:scaleY(.974)}38%{transform:scaleY(.926)}54%{transform:scaleY(.944)}60%{transform:scaleY(.896)}84%{transform:scaleY(.907)}90%{transform:scaleY(.86)}100%{transform:scaleY(.87)}}
    .snore{transform-origin:0 2px;animation:snore .86s 3 ease-in-out both}@keyframes snore{50%{transform:scale(1.35)}}`];
}
paint('faisalabad-chiniot-bazaar', chiniot);

// ---------- Aminpur Bazaar: a wedding-card press on a monsoon day, seen from the flooded street ----------
function aminpur(s, joke) {
  const rand = rng(31);
  // ---- rain sky, wet pastel houses and a street full of umbrellas
  let out = r(0, 0, 110, 130, s.lin([[0, '#3f3fb0'], [0.45, '#7d6fdc'], [0.75, '#f0a0d0'], [1, '#ffd0a8']]));
  const puff = p('M-10,18 C-14,8 0,2 8,8 C12,-2 30,-2 34,8 C44,0 62,4 62,14 C74,10 86,18 80,26 C60,34 10,32 -10,26Z', '#5a55c0', 1.2, '#2a2378') + l('M4,14 q6,-7 12,0 M30,12 q7,-8 14,0 M56,20 q6,-7 12,0', '#a59cf0', 1.6);
  out += puff + at(16, -10, 0.8, 0, puff);
  const home = (x, y, w, col, q) => r(x, y, w, 110 - y, col, 1, 0, '#5a3570') + veil(`M${x + w * 0.6},${y} h${w * 0.4} v${110 - y} h${-w * 0.4}Z`, '#3a2a80', 0.3) + p(range(3, (j) => range(Math.floor(w / 7), (i) => ((i + j + q) % 3 ? '' : `M${x + 2 + i * 7},${y + 5 + j * 11} h4 v6 h-4Z`))), '#ffe48a', 0.6, '#5a3570') + p(range(3, (j) => range(Math.floor(w / 7), (i) => ((i + j + q) % 3 ? `M${x + 2 + i * 7},${y + 5 + j * 11} h4 v6 h-4Z` : ''))), '#5f4a90', 0.6, '#5a3570') + r(x - 1, y - 1.6, w + 2, 2.6, lite(col, 0.5), 0.6, 0, '#5a3570');
  out += home(-3, 34, 20, '#f08fa0', 0) + home(64, 40, 22, '#8fc7e8', 1) + home(16, 46, 16, '#f5c07a', 2) + home(50, 52, 16, '#9fd8a8', 0) + home(32, 56, 18, '#d79be0', 1);
  const brolly = (x, y, k, a, b) => at(x, y, k, 0, l('M0,2 V16', INK, 1.6), umbrella(26, 10, [a, b, a, b], 1.8));
  out += r(-2, 104, 100, 30, '#7a6ad8') + l(range(7, (i) => `M${2 + i * 13},${112 + (i % 3) * 6} h8`), '#b9b0ff', 1) + range(7, (i) => { const x = 3 + i * 13.4, y = 84 + (i % 2) * 7; return p(`M${x - 6},${y + 34} v-20 q0,-7 6,-7 q6,0 6,7 v20Z`, ['#e4382b', '#1fa35a', '#f7a81b', '#17a3b8', '#e5408b', '#2a5bd7'][(i * 2 + 1) % 6], 1.1) + l(`M${x + 2.6},${y + 14} v18`, '#1c0f3a', 0.6) + brolly(x, y, 0.84, [C.gold, C.rani, C.par, C.ver, C.teal, C.mar, C.rani][i], [C.ver, C.cream, C.cream, C.gold, C.cream, C.cob, C.gold][i]); });

  // ---- the shop: warm wall, shelves of books, cards drying on strings
  let shop = r(84, 14, 160, 116, s.lin([[0, '#a83a4a'], [0.5, '#e0703a'], [1, '#8a2f4a']]));
  const shelf = (y, h, seed) => books(92, y, 150, h, seed) + r(90, y, 154, 2.6, C.woodL, 1);
  shop += shelf(50, 14, 4) + shelf(69, 15, 9) + shelf(88, 15, 15) + shelf(108, 16, 21) + r(84, 14, 160, 116, '#7a2438', 0, 0, INK, 'opacity=".48"') + c(178, 44, 54, s.glow('#ffb347'), 0, INK, 'opacity=".85"');
  const card = s.sym('card', () => p('M-7,0 h14 v11 h-14Z', 'inherit', 1) + r(-5.8, 1.2, 11.6, 8.6, 'none', 0.5, 0, C.gold) + p('M0,8.4 C-5,5 -3.6,2.2 -1.6,2.4 Q-.4,2.6 0,3.8 Q.4,2.6 1.6,2.4 C3.6,2.2 5,5 0,8.4Z', C.ver, 0.5) + r(-1, -1.8, 2, 3.6, C.woodL, 0.5));
  const drying = l('M90,33 Q130,41 166,33 M190,33 Q216,39 244,31', INK, 0.8) + range(4, (i) => s.put(card, 100 + i * 17, 36.6 + [0, 1, 1, -0.6][i], 1, [6, -4, 5, -7][i], `fill="${['#ffd0e4', '#fff3da', '#bfeaf2', '#ffe48a'][i]}"`)) + range(3, (i) => s.put(card, 200 + i * 16, 35.6 - i * 0.4, 1, [-5, 6, -3][i], `fill="${['#c8f0c0', '#ffd0e4', '#fff3da'][i]}"`));

  // ---- the press: cast iron, painted like a truck
  const G = '#1fa35a', GD = '#0d5a38', GL = '#7fe0a0';
  const leg = s.form('M136,130 C138,114 144,106 148,98 L152,66 H182 L188,98 C190,108 196,116 198,130 H186 C182,120 176,115 167,115 C158,115 152,120 148,130Z', G, [veil('M172,60 L178,100 L188,132 H202 V60Z', GD, 0.7), l('M141,128 C143,116 149,108 152,99 L156,70', GL, 1.4), l('M152,128 C156,118 160,112 168,112 C176,112 180,118 184,128', C.gold, 1.2)], 2.8);
  const wheel = at(207, 92, 1, 0, mv('turn', undefined, c(0, 0, 27, 'none', 8.4), c(0, 0, 27, 'none', 5, C.ver), c(0, 0, 28.6, 'none', 0.9, '#ff9a8a'), c(0, 0, 25.4, 'none', 1.2, C.gold), l(range(6, (i) => { const a = i * 1.0472, b = a + 0.5; return `M${Math.cos(a) * 5},${Math.sin(a) * 5} Q${Math.cos(b) * 14},${Math.sin(b) * 14} ${Math.cos(a) * 24.4},${Math.sin(a) * 24.4}`; }), INK, 5.4), l(range(6, (i) => { const a = i * 1.0472, b = a + 0.5; return `M${Math.cos(a) * 5},${Math.sin(a) * 5} Q${Math.cos(b) * 14},${Math.sin(b) * 14} ${Math.cos(a) * 24.4},${Math.sin(a) * 24.4}`; }), C.mar, 2.6), c(0, 0, 6.4, C.ver, 1.8), s.put(bloom(s, C.gold, C.cream, C.ver), 0, 0, 0.4), l('M0,-27 V-34', INK, 5.4), l('M0,-27 V-34', C.cream, 2.6)));
  const disc = at(150, 52, 1, -12, mv('spin', undefined, c(0, 0, 16, C.cob, 2.6), c(0, 0, 12.6, '#4d86ff'), p('M0,0 C6,-10 14,-2 9,6 C4,13 -9,12 -11,2 C-12,-7 -4,-12 3,-10 C-4,-9 -8,-3 -5,3 C-2,8 5,6 5,1 Q4,-3 0,0Z', C.cobD), l('M-9,-6 Q-5,-11 1,-12', '#d0e2ff', 1.6), dots([[12, -8], [14, 2], [-13, 6]], 2, '#9fc2ff')), c(0, 0, 2.6, C.gold, 1.2));
  const rollers = range(3, (i) => at(148 + i * 3, 70 + i * 4.6, 1, -24, r(-15, -2, 30, 4, ['#2a2a4c', C.rani, '#2a2a4c'][i], 1.2, 2) + l('M-12,-.9 h20', '#fff', 0.7) + r(-17.4, -1, 2.4, 2, C.gold, 0.7) + r(15, -1, 2.4, 2, C.gold, 0.7)));
  const jaw = s.form('M118,96 L146,81 L153,101 L125,117Z', '#c9d2e4', [veil('M121,110 L153,94 V120 H121Z', '#5a5a90', 0.5), p('M123.6,97.6 L143,87 L147.6,100 L128,110.6Z', '#ffd0e4', 0.9), p('M126,98.6 L142,90 L145.4,99.4 L129,108Z', 'none', 0.6, C.gold), p('M136.6,103 C131,102 130.6,98.4 132.6,97.6 Q134,97 135,98 Q134.6,96 136.4,95.4 C139,95 140.4,99 136.6,103Z', C.ver, 0.6)], 2.2);
  const works = cog(168, 102, 11.5, 12, C.gold, 1.6) + cog(183, 113.6, 7.4, 9, C.rani, 1.4) + l('M156,121 L139,130 M130,130.4 h20', INK, 4) + l('M156,121 L139,130 M130,130.4 h20', C.mar, 2) + s.put(bloom(s, C.rani, C.cream, C.gold), 168, 82, 0.62);
  const machine = [leg, works, wheel, disc, rollers];
  const pile = (x, y, n, w, seed) => { const q = rng(seed); return list(n, (i) => { const k = (q() - 0.5) * 3, col = ['#ffd0e4', '#fff3da', '#bfeaf2', '#ffe48a', '#c8f0c0'][i % 5]; return p(`M${x + k},${y - i * 2.6} h${w} v-2.6 h${-w}Z`, col, 0.7); }).join(''); };

  // ---- the printer, inky to the elbows
  const shirt = '#fff0d2', shD = '#c79f74';
  const man = s.form('M160,68 C166,62 194,62 200,68 C206,78 206,96 206,120 H154 C154,96 154,78 160,68Z', shirt, [veil('M188,60 C200,76 198,100 200,122 H210 V60Z', shD, 0.6), p('M166,84 H196 L199,122 H162Z', '#2f6fd8', 1.2), l('M170,64 L168,84 M191,64 L194,84', '#2f6fd8', 3), p('M172,92 q2,-4 4,0 q2,-4 4,0 q3,1 0,6 q-4,3 -7,0 q-3,-4 -1,-6Z', '#1a3690')], 2.4) + p('M173,56 h13 l2,9 q-9,6 -17,0Z', SKIN.wheat[1], 1.4) + p('M168,64 Q180,73 192,64 L194,68 L181,77 L166,69Z', lite(shirt, 0.3), 1.2);
  const smudge = p('M5.6,2 q3,-1 3.4,1 q-1,2.4 -3.4,1.4 q-1.4,-1.4 0,-2.4Z M-5,3.4 q2,-1.6 3.4,.2 q.4,2 -1.8,2 q-2.4,-.4 -1.6,-2.2Z', C.cobD) + l('M-2,-10.6 q3,-1.4 5,.4', C.cobD, 1.6);
  const curls = (h) => p('M-9.4,3 C-12,-1 -11,-5 -12.4,-8 C-13,-13 -9,-14 -8,-17 C-5,-21 -1,-18.6 1,-20.4 C5,-22 7,-18 10,-17 C14,-14 11,-10 12,-7 C12,-4 10.4,-4 9.8,-3 C10,-6 8.6,-8 7,-9.4 C5,-8 3,-10.6 1,-9.4 C-1,-8.4 -3,-10 -5,-8.6 C-7,-7 -6.6,-3 -7,-.4 C-7.4,1.4 -8.4,2.4 -9.4,3Z', h, 1.4) + l('M-8.6,-10 q2,-3 4,-1 M-3,-15 q2.4,-2.6 4.4,-.4 M4,-15.6 q2.6,-2 4.4,.6 M7,-11.6 q2,-1.4 3,.4', lite(h, 0.4), 0.9);
  const pen = l('M-9,-3 L-13,4', INK, 2.4) + l('M-9,-3 L-13,4', C.ver, 1.2);
  const printer = (o) => head(s, { x: 179, y: 43, s: 1.1, dir: -1, light: 1, skin: SKIN.wheat, eyes: 'open', gaze: [0.8, 0.8], brow: 0.8, mouth: 'grin', mo: 'thin', hairC: '#2a1712', hair: curls, over: pen, face: smudge + c(-1.2, -0.2, 3.9, 'none', 1.3) + c(6.8, -0.4, 3.5, 'none', 1.3) + l('M2.7,-.4 h.7 M-5,-1 L-8,-2', INK, 1.2), w: 2, ...o });
  const armIn = limb([[165, 73], [146, 78], [140, 88]], 8.6, shirt, { shade: shD, side: -1 });
  const armOut = limb([[196, 72], [214, 78], [210, 64]], 8.6, shirt, { shade: shD });
  const holdIn = palm(s, 139.6, 85, 1, 110, 'grip', SKIN.wheat, 1.3), holdOut = palm(s, 210, 67, 1, -96, 'grip', SKIN.wheat, 1.3);

  // ---- shop front: brick pillar, plastic sheet heavy with rain water
  const pillar = r(84, 16, 9, 116, bricks(s, '#c4583a', { w: 6, h: 2.8, seed: 5 }), 1.8) + veil('M89,16 h4 v116 h-4Z', '#3a1020', 0.35);
  const tarp = s.form('M80,-4 H244 V20 Q232,30 214,24 Q196,19 184,24 Q158,34 134,22 Q116,14 98,21 L82,17Z', '#2a86e0', [p(range(9, (i) => `M${84 + i * 20},-6 h8 l-4,42 h-8Z`), '#ffd34d'), veil('M80,14 Q98,24 116,15 Q136,20 158,28 Q184,20 196,16 Q214,22 244,16 V34 H80Z', '#16307a', 0.4), l('M90,2 q4,6 2,12 M150,2 q8,10 6,22 M206,0 q8,10 6,20', '#fff', 1.2, 'opacity=".6"'), p('M137,13 H181 Q172,27 158,28 Q145,26 137,13Z', '#7fd8f2', 1), l('M137,13 q5.5,-1.6 11,0 t11,0 t11,0 t11,0', '#fff', 1), p('M152,20 q4,-4.6 9,-1.4 l4,-2.6 l-.6,6.6 l-3.6,-2 q-5,3 -8.8,-.6Z', '#ff7a2a', 0.9), c(154.4, 19.4, 0.8, INK), c(149, 17.4, 0.9, 'none', 0.5, '#fff')], 2.8) + range(5, (i) => drop([98, 134, 159, 186, 215][i], [27, 30, 37, 31, 32][i], 0.9));

  // ---- water in the street, paper boats, a frog on the books
  const wave = (y, col, w, o) => l(`M-4,${y} ` + range(16, (i) => `q4,${i % 2 ? 2 : -2.4} 8,0 q4,${i % 3 ? 2 : -1.6} 8,0 `), col, w, `opacity="${o}"`);
  const water = r(84, 126, 160, 8, '#ffcf8a', 1.8) + l('M92,129 h40 M140,131 h50 M200,129 h34', '#b8623e', 0.9) + r(-2, 131, 244, 52, s.lin([[0, '#5a6fe0'], [0.4, '#3a4fc0'], [1, '#2a2f90']])) + e(170, 134, 62, 26, s.glow('#ff9a4a'), 0, INK, 0, 'opacity=".8"') + l('M-2,131.6 H242', '#cfe0ff', 1.6) + wave(139, '#a8c4ff', 1.2, 0.9) + wave(148, '#8fa8ff', 1.1, 0.7) + wave(159, '#8fa8ff', 1, 0.6) + wave(170, '#8fa8ff', 1, 0.5) + range(9, (i) => e(12 + i * 27, 143 + ((i * 17) % 28), 6, 1.7, 'none', 0.8, '#dbe8ff')) + range(9, (i) => e(12 + i * 27, 143 + ((i * 17) % 28), 2.6, 0.7, 'none', 0.7, '#fff'));
  const boat = (x, y, k, col, a = 0) => at(x, y, k, a, p('M-4,0 L0,-11 L4,0Z', '#fffaf0', 1.4), p('M0,-11 L4,0 H.6Z', '#d8c8e8'), p('M-12,-4 L-6,3 H6 L12,-4 L4,-1 L0,-4 L-4,-1Z', col, 1.5), l('M-9,-2 L-5,1.4 H5', '#fff', 0.8), l('M-10,5 h20', '#dbe8ff', 1));
  const fleet = boat(72, 150, 1.1, '#ffd0e4', -4) + boat(150, 156, 1.25, '#ffe48a', 5) + boat(212, 147, 0.95, '#c8f0c0', -3) + boat(24, 164, 1, '#bfeaf2', 3);
  const frog = at(222, 111, 1, 0, p('M-8,0 C-11,-4 -8,-9 -4,-9.6 C-4.6,-13 -.6,-13.6 0,-10.8 C.6,-13.6 4.6,-13 4,-9.6 C8,-9 11,-4 8,0Z', '#5fc24a', 1.4) + p('M-5,0 C-6,-4 6,-4 5,0Z', '#d8f5a0') + dots([[-2.6, -11], [2.4, -11]], 3, '#fff', 0.6) + dots([[-2.8, -11], [2, -11]], 1.4, INK) + l('M-4,-6 Q0,-3.4 4,-6', INK, 1) + p('M-3,-14.4 h6 l-1,-4.6 h-4Z', C.ver, 0.9) + l('M-4.6,-14 h9.2', INK, 1.8));
  const stack = p('M210,111 h26 v5 h-26Z', C.ver, 1.2) + p('M207,116 h28 v5 h-28Z', C.gold, 1.2) + p('M209,121 h30 v5.4 h-30Z', C.teal, 1.2) + l('M212,113.4 h20 M210,118.4 h20 M212,123.6 h22', '#fff', 0.9);

  // ---- the donkey that brought the paper, and the bridegroom with no cards on his wedding day
  const donkey = (o = {}) => at(99, 104, 1.02, 0, s.form('M-46,30 C-36,24 -28,22 -20,24 L8,30 C14,38 13,48 9,54 L10,80 H-2 L-4,58 H-20 L-22,80 H-46Z', '#a9a3c4', [veil('M-46,44 Q-10,60 14,44 V84 H-46Z', '#3a2f6a', 0.4), l('M-24,34 q3,6 2,12 M-10,38 q2,5 1,10', '#6f689a', 1)], 2.6) + donkeyHead(s, { gaze: 1, ...o }), p('M-20.4,34 H8.6 L10.8,38 V47 L-24,44Z', '#a9a3c4'), l('M-19,26 Q-4,34 6,27', INK, 5), l('M-19,26 Q-4,34 6,27', C.ver, 3), l('M-19,26 Q-4,34 6,27', C.gold, 1.2, 'stroke-dasharray=".1 2.6"'));
  const paperHat = at(94, 92, 1, -10, p('M-11,1 L0,-11 L11,0 Q0,5 -11,1Z', '#fff3da', 1.6) + p('M-12,1 Q0,7 12,0 L11,-4 Q0,1 -11,-3Z', '#ffd0e4', 1.3) + l('M-3,-4 h5 M-2,-6.4 h3.6', '#a58fc0', 0.7));
  const cloth = '#ffcf4a', clD = '#c8730f';
  const zari = s.pat(8, 8, r(0, 0, 8, 8, cloth) + p('M4,1 q2,3 0,6 q-2,-3 0,-6Z', '#fff3da', 0.3, clD) + dots([[0, 0], [8, 0], [0, 8], [8, 8]], 1.8, C.ver) + dots([[0, 4], [8, 4]], 0.9, clD));
  const suit = s.form('M34,92 C40,86 62,86 70,92 C78,104 82,140 84,184 H18 C20,140 24,104 34,92Z', zari, [veil('M34,88 C26,110 26,150 28,184 H14 V88Z', '#8a3a10', 0.45), l('M54,94 V184', C.ver, 2.4), l('M54,94 V184', C.cream, 1, 'stroke-dasharray=".1 4"'), l('M66,110 q4,26 4,70 M40,112 q-4,26 -4,68', clD, 1)], 3.2) + p('M46,78 h13 l2,10 q-9,7 -17,0Z', SKIN.tan[1], 1.6) + p('M42,86 Q53,97 65,86 L67,92 Q54,103 40,92Z', C.ver, 1.6) + l('M43,89.6 Q54,99.6 65,89.6', C.gold, 1.4, 'stroke-dasharray=".1 2.2"');
  const turban = at(0, 0, 1, 0, p('M-10,-3 C-15,-2 -17,8 -15,20 L-9,19 C-10,10 -9,4 -8,-1Z', C.ver, 1.8), l('M-14.6,16 L-9.4,15.4', C.gold, 1.6), p('M2,-18 C-4,-24 -8,-30 -7,-35 C0,-33 6,-33 11,-36 C12,-30 10,-24 7,-18Z', C.ver, 1.8), l('M1,-19 L-4,-32 M3.4,-19 L2,-33 M6,-19 L8,-33', C.gold, 1.1), s.form('M-10.6,-3 C-15,-12 -9,-21.4 1,-21 C11,-21.4 16,-13 11,-4 C6,-9.4 -4,-9.6 -10.6,-3Z', C.ver, [l('M-12,-8 Q0,-18 13,-9 M-9,-14 Q2,-23 12,-14 M-10,-4 Q0,-13 11,-5.4', C.gold, 2), l('M-12,-8 Q0,-18 13,-9', '#fff3da', 0.7), veil('M-14,-4 Q-12,-20 0,-22 L-14,-22Z', '#7a1230', 0.4)], 2), c(5, -15, 3, C.par, 1.1), c(4.2, -15.8, 1, '#c8ffd8'), dots([[5, -10.4]], 2.2, '#fff', 0.5));
  const groom = (o) => head(s, { x: 53, y: 66, s: 1.12, dir: 1, light: 1, skin: SKIN.tan, eyes: 'open', gaze: [0.9, 0.2], brow: 2.2, mouth: 'grit', mo: 'thin', hairC: '#241512', hair: 'side', w: 2, ...o });
  const grip = limb([[38, 98], [26, 116], [33, 92]], 9.6, cloth, { shade: clD, hi: '#fff0b8' });
  const shade = l('M35,18 V104', INK, 4.4) + l('M35,18 V104', C.woodL, 2) + at(39, 6, 1, -5, umbrella(82, 25, [C.ver, C.cream, C.mar, C.cream, C.par, C.cream, C.cob, C.cream], 2.8)) + range(4, (i) => drop([2, 24, 45, 66][i], [40, 38, 37, 35][i], 0.9)) + palm(s, 34, 91, 0.95, -84, 'grip', SKIN.tan, 1.4);
  const watch = limb([[70, 98], [84, 116], [66, 118]], 9.6, cloth, { shade: clD, hi: '#fff0b8', side: 1 }) + palm(s, 66, 118, 0.95, 176, 'grip', SKIN.tan, 1.4) + r(70, 112.4, 4, 11, '#3a2a4c', 1, 1) + c(72, 118, 4.4, '#fffaf0', 1.4) + l('M72,115.4 V118 L74,119', INK, 0.9);
  const rain = l(range(52, (i) => { const x = (i * 47) % 250, y = (i * 61) % 178, out = x < 84 || y > 128; return out ? `M${x},${y} l-2.6,9` : ''; }), '#e6f0ff', 0.9, 'opacity=".75"') + l(range(14, (i) => `M${92 + i * 11},${20 + ((i * 7) % 5)} m0,8 l-1.6,6`), '#e6f0ff', 0.8, 'opacity=".5"');

  const wet = l('M66,160 q6,-2.4 12,0 t12,0 M88,163 q6,-2.4 12,0 t12,0', '#dbe8ff', 1.4);
  const back = [out, shop, drying, man, armIn, armOut], press = (inner) => [inner, holdIn, holdOut], front = [pile(116, 126, 5, 22, 3), pillar, tarp, stack, frog, water, fleet], calm = {};
  if (!joke) return [[back, printer(calm), press([machine, jaw]), front, donkey(), wet, paperHat, suit, groom({}), turbanOn(turban), shade, watch, rain]];

  // ---- the joke: the press runs wild and prints the wrong bridegroom
  const oops = s.sym('oops', () => p('M-8,-6 h16 v12 h-16Z', '#ffd0e4', 1.1) + r(-6.6, -4.6, 13.2, 9.2, 'none', 0.6, 0, C.gold) + p('M-3,3 C-3.4,0 -3,-1.4 -1.6,-2 L-2,-5 L.2,-2.4 L1.6,-5 L1.8,-1.6 L4.6,1.6 Q4,3.4 1.6,2.4 L1,3.6Z', '#8f88b8', 0.7) + c(0.8, -0.6, 0.5, INK));
  const sheets = [[-32, 58, 380, 0.7], [18, 56, -340, 0.8], [66, 60, 400, 0.9], [-88, -92, -380, 1], [88, 11, 365, 0.85], [-112, 66, -350, 1], [46, -72, 300, 1.05], [92, 48, 350, 1.1]].map(([x, y, a, d]) => g(`class="fly" style="--x:${x}px;--y:${y}px;--t:${a}deg;--d:${d}s"`, s.use(oops, 138, 98)));
  const bride = head(s, { x: 25, y: 41, s: 0.82, dir: 1, light: -1, skin: SKIN.fair, fem: true, eyes: 'half', gaze: [0.5, 0.8], brow: 0.4, mouth: 'lips', hairC: '#241512', hair: parting, over: veilOver(C.ver, C.gold, 2.2) + l('M2.4,-13 V-8.6', C.gold, 1) + c(2.6, -7, 1.7, C.gold, 0.6) + c(2.6, -7, 0.7, C.ver) + c(6.8, 5.6, 2, 'none', 0.9, C.gold), w: 2, blush: 0.8 });
  const wrong = s.form('M0,0 H92 V76 H0Z', '#e5408b', [s.form('M4,4 H88 V72 H4Z', '#fff3da', p(range(16, (i) => { const a = (i / 16) * Math.PI * 2, b = a + 0.2; return `M46,42 L${46 + Math.cos(a) * 60},${42 + Math.sin(a) * 60} L${46 + Math.cos(b) * 60},${42 + Math.sin(b) * 60}Z`; }), '#ffe08a'), 1.4), p('M46,70 C6,48 4,20 20,12 C32,6 42,12 46,22 C50,12 60,6 72,12 C88,20 86,48 46,70Z', '#ffb0cf', 1.8), l('M46,65 C11,46 9,22 22,15.6 C33,11 42,17 46,28 C50,17 59,11 70,15.6 C83,22 81,46 46,65Z', '#fff', 1, 'stroke-dasharray=".1 2.8"'), p('M8,76 C10,60 18,56 27,56 C36,56 42,62 44,76Z', C.ver, 1.6) + l('M14,66 Q26,72 40,66', C.gold, 1.2), p('M46,76 C46,62 52,56 62,57 C74,58 82,64 84,76Z', C.gold, 1.6) + dots([[56, 66], [64, 70], [72, 66], [78, 71]], 2, C.ver), bride, at(63, 38, [-0.72, 0.72], 0, donkeyHead(s, { eyes: 'half', mouth: 'smile', gaze: 1 }), at(-1, -3, 0.92, 4, turban)), range(4, (i) => s.put(bloom(s, C.ver, C.gold, C.cream), [9, 83, 9, 83][i], [9, 9, 67, 67][i], 0.42)), r(1.4, 1.4, 89.2, 73.2, 'none', 1.4, 0, C.gold)], 3.2);
  const heart = (x, y, k, a) => at(x, y, k, a, p('M0,5 C-7,0 -5,-6 -1.6,-5 Q0,-4.4 0,-2.6 Q0,-4.4 1.6,-5 C5,-6 7,0 0,5Z', C.rani, 1.4) + l('M-2.8,-2.4 q-.6,1.4 .4,2.6', '#fff', 0.8));
  return [[back, mv('off', 1.35, printer(calm)), mv('on', 1.35, printer({ eyes: 'wide', gaze: [0, 0.9], brow: 2.6, mouth: 'o' })), mv('shake', 0.35, press([machine, jaw])), front, sheets,
    mv('zoom', 1.3, at(117, 47, 1, 3, wrong)),
    mv('off', 1.85, donkey()), mv('on', 1.85, donkey({ eyes: 'happy', mouth: 'grin' })), wet, mv('off', 1.95, paperHat), suit, mv('off', 1.75, groom({})), mv('on', 1.75, groom({ eyes: 'wide', gaze: [0.7, 0.5], brow: 2.8, mouth: 'shout', hair: 'fringe', mo: undefined })), shade, mv('land', 1.8, turbanOn(turban)), mv('on', 2, burst(52, 50, 24, 29, 5, C.gold, 1.8, -2.5, -0.7)), watch, rain,
    mv('pop', 2.05, heart(118, 70, 1.3, 12)), mv('pop', 2.13, heart(76, 74, 1, -14)), mv('pop', 2.2, heart(107, 56, 0.9, -8))],
    `.turn{animation:turn .3s .3s 5 linear both}@keyframes turn{to{transform:rotate(360deg)}}
    .spin{animation:turn .5s .3s 3 linear both}
    .shake{animation:shake .12s 9 linear both}@keyframes shake{25%{transform:translate(1.6px,-1px)}75%{transform:translate(-1.6px,1px)}}
    .fly{transform-box:fill-box;transform-origin:center;animation:fly .9s cubic-bezier(.2,.6,.5,1) both}@keyframes fly{0%{transform:scale(0)}30%{transform:translate(calc(var(--x)*.4),-50px) rotate(calc(var(--t)*.4))}100%{transform:translate(var(--x),var(--y)) rotate(var(--t))}}
    .zoom{transform-origin:138px 98px;animation:zoom .5s cubic-bezier(.3,1.3,.5,1) both}@keyframes zoom{from{transform:scale(0) rotate(-200deg)}}
    .land{transform-origin:53px 50px;animation:land .5s ease-in both}@keyframes land{40%{transform:translate(26px,-44px) rotate(200deg)}100%{transform:translate(42px,43px) rotate(352deg) scale(.96)}}`];
}
const turbanOn = (t) => at(53, 66, 1.12, 0, t);
paint('faisalabad-aminpur-bazaar', aminpur);

// ---------- Karkhana Bazaar: a home-made machine with a face, and the ustad somewhere inside it, noon ----------
function karkhana(s, joke) {
  const rand = rng(41);
  // ---- tin wall, tool board, open door to the hot street
  const tin = s.pat(8, 30, r(0, 0, 8, 30, '#1f8c92') + r(0, 0, 2.4, 30, '#2fb0b0') + r(5, 0, 2, 30, '#14666f') + dots([[4, 3], [4, 18]], 1, '#0c4a52'));
  let room = r(0, 0, 240, 130, tin) + r(-2, -2, 244, 8, '#c9603a', 1.6) + l('M0,1.6 H240', '#ff9a6a', 1) + dots(list(20, (i) => [6 + i * 12, 4]), 1.2, '#7a2f22') + l('M0,72 H240', '#0c4a52', 1) + l('M0,73.4 H240', '#6fe0d8', 0.6);
  // samples of the city's cloth drying under the roof
  room += l('M0,8 Q60,15 122,8 T244,9', INK, 0.8) + range(12, (i) => { const x = 6 + i * 9.4, y = 9.6 + Math.sin((i / 12) * Math.PI) * 2; return p(`M${x},${y} h7 l-.4,8 q-3.2,1.6 -6.4,0Z`, [C.rani, C.gold, C.cob, C.cream, C.ver, C.par][i % 6], 0.7) + (i % 2 ? l(`M${x + 1},${y + 3} h5 M${x + 1},${y + 5.4} h5`, i % 4 === 1 ? C.ver : C.gold, 0.8) : dots([[x + 2, y + 3], [x + 5, y + 3], [x + 3.4, y + 6]], 1.4, i % 4 ? C.cream : C.gold)); });
  // things on hooks above the machine: fan belts, funnel, horn, coil of rope, a painted picture of a bus
  room += l('M134,17 H200', INK, 2.6) + l('M134,17 H200', C.mar, 1.2) + l('M138,17 v5 M150,17 v4 M163,17 v4 M179,17 v3', INK, 1) + e(138, 30, 4, 8, 'none', 3.4) + e(138, 30, 4, 8, 'none', 1.5, '#8d7fc0') + p('M145,21 h10 l-3.4,7 v6 h-3.2 v-6Z', '#dfe6f2', 1.2) + l('M147,23 l2.4,5', '#fff', 1) + c(163, 27, 5.4, 'none', 4) + c(163, 27, 5.4, 'none', 2.2, '#ffe39a') + c(163, 27, 5.4, 'none', 0.8, '#b8862f', 'stroke-dasharray="1 1"') + r(170, 20, 19, 14, C.gold, 1.4) + r(172, 22, 15, 10, '#8fe0ff', 0.7) + p('M173.6,30 v-5 q0,-1.6 1.6,-1.6 h7 l3,3 v3.6Z', C.rani, 0.8) + p('M176,25 h2.4 v2 h-2.4Z M180,25 h2 l1.4,2 h-3.4Z', '#fffaf0', 0.4) + c(176, 30, 1.2, INK) + c(182.4, 30, 1.2, INK);
  room += at(228, 112, 1, 0, p('M-10,12 V-8 h20 V12Z', C.mar, 1.4), l('M-10,-3 h20 M-10,7 h20', '#a85a14', 1.4), p('M-4,0 h8 v4 h-8Z', C.cream, 0.7));
  // spare cogs and a fan belt against the wall
  room += cog(8, 76, 9, 10, '#aab4cc', 1.2) + cog(20, 90, 7, 9, C.mar, 1.2) + cog(5, 99, 8, 10, C.rani, 1.2) + e(22, 70, 5, 8, 'none', 3.4, INK, 20) + e(22, 70, 5, 8, 'none', 1.6, '#6d6690', 20);
  const door = s.form('M72,30 H104 V126 H72Z', s.lin([[0, '#ffe27a'], [0.6, '#ffc45a'], [1, '#ff9a5a']]), [r(74, 40, 14, 60, '#f08a5a', 1, 0, '#9a4a3a'), r(88, 34, 18, 70, '#ffb878', 1, 0, '#9a4a3a'), p('M76,46 h4 v6 h-4Z M82,46 h4 v6 h-4Z M91,42 h4 v7 h-4Z M98,42 h4 v7 h-4Z M91,56 h4 v7 h-4Z M98,56 h4 v7 h-4Z', '#8a5470', 0.6, '#9a4a3a'), p('M72,64 h34 l-2,6 h-30Z', C.par, 0.9), l('M78,64 l-1,6 M86,64 v6 M94,64 l1,6', C.cream, 2), r(72, 98, 34, 30, '#f2a05a'), person({ x: 86, y: 106, s: 0.62, skin: SKIN.brown, top: C.cream, walk: 2, front: [7, -34, 4, -44], back: [-7, -34, -4, -44], head: { mo: true }, hold: at(-4, 0, 1, 0, p('M-13,-1 C-15,-9 -6,-13 0,-12 C7,-13 15,-9 13,-1 Q0,3 -13,-1Z', '#5fae4a', 1), l('M-8,-4 l3,-5 M-2,-3 l1,-7 M4,-3 l2,-6 M9,-3 l1,-4', '#c8f0a0', 0.9), l('M-9,-1 Q0,1 9,-1', C.ver, 1)) })], 2.4) + r(70, 24, 36, 8, '#a9b4c8', 1.6, 1) + l('M71,26.4 h34 M71,29 h34', '#6d7894', 0.7);
  const spanner = (k = 1, col = '#d5dcea') => p(`M${-1.6 * k},${10 * k} L${-1.2 * k},${-6 * k} C${-5 * k},${-8 * k} ${-5 * k},${-13 * k} ${-2.4 * k},${-14.6 * k} L${-2.2 * k},${-10.6 * k} L${2.2 * k},${-10.6 * k} L${2.4 * k},${-14.6 * k} C${5 * k},${-13 * k} ${5 * k},${-8 * k} ${1.2 * k},${-6 * k} L${1.6 * k},${10 * k} C${3.4 * k},${13 * k} ${2 * k},${16 * k} 0,${16 * k} C${-2 * k},${16 * k} ${-3.4 * k},${13 * k} ${-1.6 * k},${10 * k}Z`, col, 1.3) + c(0, 13 * k, 1.1 * k, INK) + l(`M${-0.4 * k},${8 * k} V${-5 * k}`, '#fff', 0.8);
  const board = s.form('M4,14 H66 V58 H4Z', '#ffb03a', [r(4, 14, 62, 3, '#ffd98a'), veil('M50,14 h16 v44 h-16Z', '#a8420c', 0.3), dots(list(40, (i) => [8 + (i % 10) * 6, 22 + Math.floor(i / 10) * 10]), 1, '#a85a14'), at(12, 34, 1, 0, spanner(0.62)), at(21, 35, 1, 0, spanner(0.76)), at(32, 37, 1, 0, spanner(0.9)), l('M43,46 V31 M43,31 q-4,-3 -2,-8 M43,31 q4,-3 2,-8 M43,46 q-3,5 0,7 q3,-2 0,-7', '#a85a14', 1.6, 'stroke-dasharray="2 1.6"'), p('M53,24 h9 q3,2 2,5 h-3 l-1,-2 h-8Z', '#5a5a78', 1.1), l('M57,28 V46', INK, 3.4), l('M57,28 V46', C.ver, 1.8)], 2);
  // sunbeams with dust in them
  const beams = p('M20,9 L52,9 L150,130 L96,130Z M74,9 L92,9 L206,130 L176,130Z M150,9 L176,9 L244,86 V120Z', '#fff3b0', 0, INK, 'opacity=".26"') + dots(list(34, () => [40 + rand() * 170, 16 + rand() * 100]), 1.1, '#fff8d8');
  // shelf on the right: paint tins, a motor, coils of wire and a kettle kept hot on the exhaust
  const shelf = r(206, 40, 40, 3, C.woodL, 1.2) + r(206, 74, 40, 3, C.woodL, 1.2) + l('M210,43 l6,6 M210,77 l6,6', INK, 1.4) + range(3, (i) => r(209 + i * 10, 28, 8.4, 12, [C.rani, C.cob, C.par][i], 1.1, 0.8) + r(209 + i * 10, 31.6, 8.4, 4, '#fff3da', 0.6) + e(213.2 + i * 10, 28, 4.2, 1.4, '#dfe6f2', 0.9)) + p('M210,74 V62 q0,-4 4,-4 h12 q4,0 4,4 v12Z', '#4a6fb8', 1.4) + l('M214,60 v12 M218,60 v12 M222,60 v12 M226,60 v12', '#1c2f6a', 1) + r(230, 65, 6, 3, '#dfe6f2', 0.9) + c(216, 90, 7, 'none', 4.6) + c(216, 90, 7, 'none', 2.6, C.mar) + c(216, 90, 5, 'none', 0.6, '#8a4a0c') + c(230, 93, 6, 'none', 4.4) + c(230, 93, 6, 'none', 2.4, C.par);

  // ---- floor with an oil rainbow, nuts and bolts
  const floor = r(-2, 124, 244, 60, s.lin([[0, '#e0884a'], [1, '#a04a3a']])) + l('M-2,124.4 H242', INK, 2) + l('M0,140 H240 M0,160 H240 M40,124 L20,182 M100,124 L92,182 M160,124 L168,182 M214,124 L236,182', '#a34f34', 1) + e(120, 154, 38, 9, '#2c1f52', 1.4) + e(114, 152.6, 26, 5.6, 'none', 1.6, '#e5408b') + e(116, 153, 20, 4, 'none', 1.4, '#ffd34d') + e(118, 153.4, 14, 2.6, 'none', 1.3, '#17b8b0');
  const prints = l(range(9, (i) => { const x = 96 + i * 15, y = 146 + Math.sin(i * 1.1) * 6 + (i > 4 ? 14 : 10) * 0.4 + (i % 2) * 4; return `M${x},${y} l4,0 M${x},${y} l3,-2 M${x},${y} l3,2`; }), '#4a2233', 1.1);
  const nut = s.sym('nut', () => p('M-3.4,0 L-1.8,-2.6 H1.8 L3.4,0 L1.8,2.6 H-1.8Z', '#d5dcea', 1) + c(0, 0, 1.2, INK)), bolt = s.sym('bolt', () => l('M0,0 H7', INK, 3) + l('M0,0 H7', '#d5dcea', 1.6, 'stroke-dasharray=".9 .7"') + p('M-3,-3 h3.4 v6 h-3.4Z', '#aab4cc', 1));
  const bits = [[88, 136, 0], [104, 140, 1], [166, 141, 0], [180, 150, 1], [70, 162, 1], [150, 168, 0], [200, 140, 0], [212, 162, 1], [96, 170, 0], [30, 150, 0]].map(([x, y, b], i) => s.put(b ? bolt : nut, x, y, 1.1, i * 37)).join('');

  // ---- the machine
  const M = '#e4382b', MD = '#8f1722', ML = '#ff8a6a';
  const rivets = (pts) => dots(pts, 2.4, C.gold, 0.6);
  const pipe = (d, col, w = 6) => l(d, INK, w + 3.4) + l(d, col, w) + l(d, lite(col, 0.55), w * 0.24, 'transform="translate(-1 -1)"');
  const flue = pipe('M116,50 V26 Q116,18 124,18 H128', C.mar) + r(111, 38, 10, 4, C.cob, 1.2) + e(129.6, 18, 2.6, 5.4, '#3a1020', 1.6) + pipe('M190,52 V34 Q190,26 198,26', C.par) + e(199.6, 26, 2.4, 5, '#3a1020', 1.6);
  const smoke = [[139, 15, 5], [150, 9, 6.6], [163, 6, 5]].map(([x, y, q]) => c(x, y, q, '#e8f6ff', 1.2) + l(`M${x - q * 0.5},${y - q * 0.1} q${q * 0.3},${-q * 0.5} ${q * 0.8},${-q * 0.3}`, '#fff', 1)).join('');
  const kettle = at(208, 22, 0.86, 0, p('M-9,4 C-10,-4 -6,-8 0,-8 C6,-8 10,-4 9,4Z', '#7fd0e8', 1.8), l('M-6,-5 Q0,-18 6,-5', INK, 2.4), p('M8,0 L15,-6 L16,-3 L9,4Z', '#7fd0e8', 1.5), c(0, -9, 1.6, C.ver, 0.8), l('M-6,-1 q1,-3 3,-4', '#fff', 1.2), l('M17,-8 q3,-3 0,-6 q-2,-3 1,-6', '#fff', 1.4));
  const wheel = at(207, 96, 1, 0, mv('turn', undefined, c(0, 0, 14, C.cob, 2.6), c(0, 0, 10, '#7fa8ff', 1), p(range(4, (i) => { const a = i * 1.5708 + 0.4; return `M${Math.cos(a) * 3},${Math.sin(a) * 3} L${Math.cos(a - 0.4) * 9},${Math.sin(a - 0.4) * 9} A9,9 0 0 1 ${Math.cos(a + 0.4) * 9},${Math.sin(a + 0.4) * 9}Z`; }), C.cobD, 0.7), c(0, 0, 3, C.gold, 1.2)));
  const legs = p('M106,122 h16 l-3,16 h-10Z M178,122 h16 l-3,16 h-10Z', '#4a3a6a', 2.2) + l('M108,127 h12 M109,132 h10 M180,127 h12 M181,132 h10', '#a89ad8', 1.4);
  const shell = s.form('M98,60 Q98,46 112,45 H188 Q202,46 202,60 V120 Q202,127 194,127 H106 Q98,127 98,120Z', M, [veil('M176,40 Q186,86 176,130 H206 V40Z', MD, 0.7), veil('M96,118 H204 V130 H96Z', MD, 0.6), l('M103,60 Q103,50.6 112,50.4 H150', ML, 2.4), r(96, 78, 108, 6.4, C.gold, 1.2), l('M98,81.2 H202', C.cob, 2.4, 'stroke-dasharray=".1 4.6"'), s.put(bloom(s, C.gold, C.cream, C.cob), 191, 102, 0.6), p('M96,40 L132,40 L170,130 H128Z', '#ffd9a0', 0, INK, 'opacity=".2"'), l('M105,90 q6,3 6,9 q0,7 -6,9 M105,95 q3,2 3,5 q0,4 -3,5', C.gold, 1.4), p('M142,88 h16 l-2,4 h-12Z', MD), l('M100,75 h10 M190,75 h9 M100,72.6 h6', MD, 1.2), range(5, (i) => l(`M${186 + i * 3},112 v7`, INK, 1.8)),
    // a sticking plaster and a patch of cloth, because why not
    at(187, 90.4, 1, 24, r(-8, -2.6, 16, 5.2, '#f3c9a0', 1, 2.4) + r(-2.6, -2.6, 5.2, 5.2, '#e0a878', 0.6) + dots([[-5.4, 0], [5.4, 0], [-1, -1], [1, 1], [-1, 1], [1, -1]], 0.8, '#a86a3a')), at(108.6, 114, 1, -8, r(-6, -5, 12, 10, C.cob, 0.9) + dots([[-3, -2], [0, -2], [3, -2], [-3, 2], [0, 2], [3, 2]], 1.4, C.gold) + l('M-7,-4 l2,1 M-7,0 l2,1 M-7,4 l2,1 M7,-4 l-2,1 M7,0 l-2,1 M7,4 l-2,1 M-4,-6 v2 M0,-6 v2 M4,-6 v2 M-4,6 v-2 M0,6 v-2 M4,6 v-2', '#fff', 0.8))], 3.6)
    + range(5, (i) => c(139 + i * 5.6, 55.4, 2.3, [C.par, C.gold, C.rani, C.gold, C.par][i], 1) + c(138.4 + i * 5.6, 54.6, 0.7, '#fff')) + l('M150,59.6 v11', INK, 1)
    + l(range(16, (i) => `M${107 + i * 5.8},127 v${5 + (i % 2) * 2.4}`), INK, 2.2) + l(range(16, (i) => `M${107 + i * 5.8},127 v${5 + (i % 2) * 2.4}`), '#ffe39a', 0.9, 'stroke-dasharray="1 .7"') + p(range(16, (i) => `M${105 + i * 5.8},${133 + (i % 2) * 2.4} h4 l-2,4.6Z`), C.gold, 0.8) + rivets([...list(9, (i) => [106 + i * 11, 48.4]), ...list(9, (i) => [106 + i * 11, 123.4])]);
  const eye = (x, a) => c(x, 66, 14.6, C.gold, 2.4) + c(x, 66, 11.4, '#fffaf0', 1.4) + l(range(9, (i) => { const q = 2.6 + i * 0.52; return `M${x + Math.cos(q) * 10.4},${66 + Math.sin(q) * 10.4} L${x + Math.cos(q) * 8.4},${66 + Math.sin(q) * 8.4}`; }), INK, 0.9) + p(`M${x + Math.cos(5.8) * 10},${66 + Math.sin(5.8) * 10} A10,10 0 0 1 ${x + Math.cos(6.8) * 10},${66 + Math.sin(6.8) * 10} L${x + Math.cos(6.8) * 7.6},${66 + Math.sin(6.8) * 7.6} A7.6,7.6 0 0 0 ${x + Math.cos(5.8) * 7.6},${66 + Math.sin(5.8) * 7.6}Z`, C.ver) + a + l(`M${x - 8},${60} q2,-4 6,-5`, '#fff', 1.4);
  const pupil = (x, dx, dy) => c(x + dx, 66 + dy, 5.4, C.cob, 1.2) + c(x + dx, 66 + dy, 2.6, INK) + c(x + dx + 1.6, 64 + dy, 1.3, '#fff');
  const lash = (x, k) => l(`M${x - 13 * k},${58} l${-3.6 * k},-3.6 M${x - 8 * k},${53} l${-2.4 * k},-4.4 M${x - 2 * k},${51} l${-0.8 * k},-4.6`, INK, 2.2);
  const eyes = eye(128, pupil(128, -4, 3)) + eye(172, pupil(172, -4, 3)) + lash(128, 1) + lash(172, -1);
  const tap = r(146.6, 74, 7, 13, '#dfe6f2', 1.6, 2) + p('M141,88 q0,-4 4,-4 h10 q5,0 5,4 q-1,3 -5,2 h-9 q-4,1 -5,-2Z', C.teal, 1.7) + l('M144,86.4 h9', '#c8fbff', 1);
  const mouth = r(120, 94, 60, 27, '#2a0d22', 2.6, 11) + p(range(6, (i) => `M${128 + i * 8},95.4 h6 v3 l-3,2.6 l-3,-2.6Z M${128 + i * 8},119.6 h6 v-3 l-3,-2.6 l-3,2.6Z`), '#fffaf0', 0.9) + c(150, 107, 14, s.glow('#ff7a2a'), 0, INK, 'opacity=".6"');
  const cone = (x, col) => p(`M${x - 4},45 L${x - 2},32 h4 L${x + 4},45Z`, col, 1.4) + l(`M${x - 2.6},36 h5.4 M${x - 3},39 h6.2 M${x - 3.4},42 h7`, lite(col, 0.5), 0.8) + e(x, 32, 2, 0.8, C.cream, 0.7) + l(`M${x},32 Q${x + (150 - x) * 0.3},22 ${x + (150 - x) * 0.5},36`, col, 1);
  const cones = cone(180, C.rani) + cone(107, C.teal) + cone(125, '#8d55d8');
  const lid = (cls) => g(cls, p('M126,46 Q128,36 150,36 Q172,36 174,46Z', C.par, 2.6), l('M133,42 Q138,39.4 148,39.2', '#a8f0b8', 1.6), c(150, 34, 3.2, C.gold, 1.6), rivets([[132, 44], [141, 43.4], [159, 43.4], [168, 44]]));
  // all this iron knits one very small sock
  const sock = pipe('M196,116 H206 Q212,116 212,122 V124', '#a9b4c8', 5) + at(212, 133, 1, 0, l('M0,-7 V-3', C.ver, 1), p('M-3.4,-4 h7 v6 q5,2 5,5 q-1,2.4 -5,2 q-6,0 -7,-4Z', '#fff3da', 1.4), l('M-3,-1.6 h6.4 M-3,1 h6.4', C.rani, 1.3));

  // ---- the ustad's arm
  const tan = SKIN.tan, blue = '#3d7be0', blueD = '#1d3f94';
  const reach = [limb([[172, 106], [142, 114], [126, 107]], 10.4, blue, { shade: blueD }), p('M150,96.5 H172 Q177.5,97 177.5,107 Q177.5,118 172,118.6 H150Z', s.lin([[0, '#2a0d22', 0], [0.7, '#2a0d22']], 0, 0, 1, 0)), p([152, 160, 168].map((x) => `M${x},95.4 h6 v3 l-3,2.6 l-3,-2.6Z M${x},119.6 h6 v-3 l-3,-2.6 l-3,2.6Z`).join(''), '#fffaf0', 0.9), limb([[128, 108], [113, 103]], 7.4, tan[0], { cap: 'butt', shade: tan[1], hi: tan[2] }), l('M129.6,101.6 L125.6,113', '#a8c8ff', 2.2), palm(s, 113, 103, 1.55, 186, 'open', tan, 1)];

  // ---- the helper with a box of everything except the right thing
  const shirt = '#ffd34d', shD = '#c8860f', ov = '#2f62d0', ovD = '#1a3688';
  const lad = s.form('M30,94 C36,87 62,87 70,94 C78,106 80,140 82,184 H16 C18,140 22,106 30,94Z', shirt, [veil('M62,86 C74,110 72,150 74,184 H88 V86Z', shD, 0.55), p('M34,106 H66 L74,186 H24Z', ov, 1.6), veil('M58,106 H68 L78,186 H64Z', ovD, 0.7), l('M36,107 L33,90 M64,107 L67,90', INK, 7), l('M36,107 L33,90 M64,107 L67,90', ov, 4.6), dots([[36, 108], [64, 108]], 3.4, C.gold, 0.8), l('M36,134 q12,4 26,0', ovD, 1.4), at(56, 156, 1, 10, r(-8, -7, 16, 14, C.rani, 1.1) + dots([[-4, -3], [0, -3], [4, -3], [-4, 1], [0, 1], [4, 1]], 1.6, C.cream) + l('M-9,-5 l2,1 M-9,0 l2,1 M-9,5 l2,1 M9,-5 l-2,1 M9,0 l-2,1 M9,5 l-2,1', '#fff', 0.9)), l('M50,140 V184', ovD, 1.2)], 3) + p('M42,78 h13 l2,9 q-9,7 -17,0Z', SKIN.wheat[1], 1.6) + p('M37,87 Q49,99 62,87 L64,92 Q50,105 35,92Z', lite(shirt, 0.4), 1.4);
  const pocket = at(24, 130, 1, -14, spanner(1.15, '#ff9a3c')) + p('M12,134 h22 v24 q-11,5 -22,0Z', ov, 2) + l('M13.6,138 h19', C.gold, 1, 'stroke-dasharray="1.6 1.2"') + s.put(bloom(s, C.ver, C.gold, C.cream), 23, 149, 0.5);
  const cap = p('M-10.6,-4 C-12,-14 -8,-20 1,-20 C9,-20 12,-14 11,-6 Q1,-11 -10.6,-4Z', C.ver, 1.9) + p('M-10,-8 L-19,-3 Q-20,0 -17,1 L-9.6,-2Z', C.verD, 1.7) + l('M-9.6,-7 Q1,-13.6 10.8,-8.6 M0,-20 Q-3,-14 -2,-9.6', '#ffb0a0', 1) + c(0.6, -20, 1.5, C.gold, 0.8);
  const boy = (o) => head(s, { x: 50, y: 65, s: 1.16, dir: 1, light: -1, skin: SKIN.wheat, eyes: 'open', gaze: [0.8, 0.7], brow: 1.8, mouth: 'wry', mo: 'thin', hairC: '#2a1712', hair: 'side', over: cap, face: p('M5.6,2.4 q3,-1 3.4,1 q-1,2.4 -3.4,1.4 q-1.4,-1.4 0,-2.4Z', '#4a3a5a', 0, INK, 'opacity=".7"') + l('M-5.4,3 l3,2 M-6,5 l3,1.6', '#4a3a5a', 1), w: 2, ...o });
  const scratch = limb([[68, 97], [84, 84], [70, 60]], 9.4, shirt, { shade: shD, hi: '#fff3b8' }) + palm(s, 70.6, 61, 0.98, -130, 'open', SKIN.wheat, 1.3);
  const banana = p('M-8,-6 C-6,4 2,9 10,6 L11,3.6 C5,4 -2,0 -4.6,-7.4Z', '#ffd93d', 1.4) + l('M-5.6,-4 C-3,3 3,6.6 9,5', '#c8960f', 0.8) + p('M-8,-6 l-.8,-3 l2.6,-.6 l1.6,2.2Z', '#6b4a1c', 0.8);
  const hammer = l('M0,12 V-6', INK, 4.6) + l('M0,12 V-6', C.woodL, 2.4) + p('M-8,-12 H5 L9,-8 L5,-5 H-8Z', '#aab4cc', 1.6) + l('M-6,-10 H4', '#fff', 1);
  const box = (goods) => at(0, 0, 1, 0, goods, limb([[34, 98], [22, 116], [40, 124]], 9.4, shirt, { shade: shD, hi: '#fff3b8' }), s.form('M36,110 H88 V128 H36Z', C.par, [r(36, 110, 52, 3, '#8fe8a8'), p(range(5, (i) => `M${39 + i * 10},119.6 l4.4,-4.6 l4.4,4.6 l-4.4,4.6Z`), C.gold, 0.7), veil('M74,110 h14 v18 h-14Z', C.parD, 0.6)], 2.4), palm(s, 40, 123, 1, 20, 'grip', SKIN.wheat, 1.3));
  const saw = p('M44,110 L52,94 L58,97 L54,110Z', '#d5dcea', 1.3) + l('M52,94 l-1.4,4.4 l-1.6,-.4 l-1,3.4 l-1.6,-.6 l-.8,3', INK, 0.8);
  const cat = at(226, 121, 1, 0, e(0, 1, 17, 8, '#2f2a42', 2.4), e(0, -1.6, 13, 5, '#171326', 1.2), l('M-14,4 l-1.6,3 M-8,7 l-1,3 M0,8 v3 M8,7 l1,3 M14,4 l1.6,3', '#6d6690', 1.4), at(0, -1, 0.82, 0, catAsleep(s, '#f4ead8', '#b8a890')), veil('M-15,2 Q0,9 15,2 L16,4 Q0,13 -16,4Z', '#171326', 1));

  const back = [room, door, board, shelf, floor, beams, prints], put = (x, y, rot, ...k) => at(x, y, 1, rot, k), chick = (shock) => hen(s, { shock });
  const engine = (top) => [flue, smoke, kettle, wheel, legs, cones, top, shell, eyes, tap, sock, mouth];
  const kid = [lad, pocket], tool = put(80, 104, 24, hammer), fruit = put(70, 106, -30, banana), bird1 = at(59, 111, 0.95, 0, chick(false));
  if (!joke) return [[back, engine(lid('')), bits, cat, reach, kid, boy({}), box([tool, saw, fruit, bird1]), scratch]];

  // ---- the joke: "hand me the spanner" gets him a hammer, a banana and a hen, while the spanner sits in the boy's own pocket
  const ustad = (o) => head(s, { x: 149, y: 32, s: 1.02, dir: -1, light: -1, skin: tan, eyes: 'wide', gaze: [0.5, 0.6], brow: -2.2, mouth: 'shout', hairC: '#2a1712', hair: 'side', stubble: true, w: 2, face: p('M3.6,4 Q8,2.6 11,6.6 Q8.6,7.4 3.8,6.2 Q-1,8 -4,8 Q-1,3 3.6,4Z', '#2a1712', 0.6) + p('M-6,-10 q3,-2.4 5,-.6 q0,2.4 -2.6,2.4 q-2.4,0 -2.4,-1.8Z M7.6,1 q2,-.4 2,1.2 q-1.4,1.4 -2.6,.4Z', '#4a3a5a', 0, INK, 'opacity=".65"') + l('M-5.4,2.6 l3,2 M-6,4.8 l3,1.6', '#4a3a5a', 1), ...o });
  const popUp = mv('spring', 1.95, p('M136,42 h27 l4,16 h-34Z', blue, 2), l('M150,46 v10', blueD, 1.4), ustad({}));
  const gift = (cls, t, ...k) => mv(cls, t, k);
  const say = mv('pop', 0.15, at(93, 21, 1, 0, bubble(46, 32, 36, 17, at(0, -0.6, 0.86, 48, spanner(1.05, '#ffb03a')))));
  const egg = p('M0,-6 C4,-6 5.4,1 4,3.6 C2.6,6 -2.6,6 -4,3.6 C-5.4,1 -4,-6 0,-6Z', '#fff3da', 1.5) + l('M-1.8,-2 q-1,2 -.4,3.4', '#fff', 1);
  return [[back, flue, g('class="puff"', smoke), kettle, wheel, legs, cones, popUp, lid('class="lid"'), g('class="grump"', shell, eyes, tap, mouth), sock, bits, cat, reach, kid, mv('off', 1.95, boy({})), mv('on', 1.95, boy({ eyes: 'wide', gaze: [0.8, -0.6], brow: 2.8, mouth: 'grit', mo: undefined })), mv('on', 2, drop(76, 50, 1.2, 0), drop(27, 58, 1, 0)),
    gift('off', 1.6, bird1), box([mv('off', 0.45, tool), saw, mv('off', 1, fruit)]), scratch,
    gift('give', 0.45, at(100, 92, 1, 60, hammer)), gift('give', 1, at(100, 94, 1, -10, banana)), gift('perch', 1.55, at(101, 98, 1, 0, mv('off', 1.95, chick(true)), mv('on', 1.95, at(-1, 1, 1, 0, chick(false))))), mv('on', 2.2, at(98, 93, 1, 14, egg)), say, mv('on', 2.35, burst(17, 119, 9, 14, 7, C.gold, 1.8, 2.3, 6.6))],
    `.turn{animation:turn .5s .3s 4 linear both}@keyframes turn{to{transform:rotate(360deg)}}
    .give{animation:give .55s both}@keyframes give{0%{transform:translate(-26px,8px) scale(.9)}20%{transform:translate(-14px,-22px) rotate(-40deg)}38%,62%{transform:none}100%{transform:translate(-50px,-170px) rotate(-420deg)}}
      .perch{transform-box:fill-box;transform-origin:50% 100%;animation:perch .75s both}@keyframes perch{0%{transform:translate(-42px,12px)}14%{transform:translate(-20px,-18px)}26%,56%{transform:none}80%{transform:translate(20px,-104px) scale(.9)}100%{transform:translate(47px,-78px) scale(.78)}}
    .spring{animation:spring .4s cubic-bezier(.3,1.8,.5,1) both}@keyframes spring{from{transform:translateY(52px)}}
    .lid{transform-origin:173px 46px;animation:lid .3s 1.93s cubic-bezier(.3,1.5,.5,1) both}@keyframes lid{to{transform:rotate(104deg)}}
    .grump{transform-origin:150px 128px;animation:grump .14s .85s 3 linear both,grump .14s 1.4s 3 linear both}@keyframes grump{25%{transform:rotate(1.2deg)}75%{transform:rotate(-1.2deg)}}
    .puff{animation:puff .5s 4 ease-in-out both}@keyframes puff{50%{transform:translateY(-3px)}}`];
}
paint('faisalabad-karkhana-bazaar', karkhana);

// ---------- Rail Bazaar: one roll of cloth flung open in front of the old gate, bright midday ----------
function rail(s, joke) {
  const rand = rng(53);
  const PK = '#e8327f', PKD = '#9c1550';
  const print = s.pat(13, 13, r(0, 0, 13, 13, PK) + p(list(6, (i) => { const a = i * 1.0472; return `M3.6,3.6 Q${3.6 + Math.cos(a - 0.5) * 3},${3.6 + Math.sin(a - 0.5) * 3} ${3.6 + Math.cos(a) * 3.4},${3.6 + Math.sin(a) * 3.4} Q${3.6 + Math.cos(a + 0.5) * 3},${3.6 + Math.sin(a + 0.5) * 3} 3.6,3.6Z`; }).join(''), C.gold, 0.3, PKD) + c(3.6, 3.6, 1, C.cream) + p('M10,6.6 q2.6,2 0,5 q-2.6,-3 0,-5Z', '#ffe9f2') + dots([[10, 9]], 1, C.ver) + p('M7.4,10.6 q-2,-1.6 -3.6,0 q1.6,1.6 3.6,0Z M9.6,3 q2,-1.6 3,.2 q-1.6,1.4 -3,-.2Z', '#6fe08a') + dots([[11.6, 0.8], [0.8, 9.4], [7.6, 0.9]], 1, C.cream));

  // ---- deep blue noon, clouds of raw cotton stitched at the edges
  let sky = r(0, 0, 240, 126, s.lin([[0, '#1238b0'], [0.55, '#2f7fe8'], [1, '#a8e4f4']]));
  const cotton = s.sym('cotton', () => p('M0,0 C-9,0 -10,-9 -1,-10 C-1,-18 11,-20 14,-13 C20,-21 32,-16 30,-8 C40,-9 42,1 33,1Z', '#fffdf4', 1.4) + p('M0,0 C10,-3 26,-3 38,-4 Q38,1 33,1Z', '#c9dcf4') + l('M1.6,-2 C-4,-3 -4,-7.4 1,-8 C1,-14.4 10,-16 12.6,-10.6 M15.6,-11 C20,-17 28.4,-14 28,-6', '#e8729a', 0.9, 'stroke-dasharray="1.8 1.6"'));
  sky += s.put(cotton, 72, 24, 0.86) + s.put(cotton, 208, 24, 0.9) + s.put(cotton, 114, 12, 0.5) + bird(98, 34, 0.6, '#0f1f5a') + bird(90, 39, 0.5, '#0f1f5a') + kite(200, 36, 0.5, C.gold, C.ver, -16);
  // street behind the gate, with the evening train letting off steam
  const flat = (x, y, w, col, q) => r(x, y, w, 128 - y, col, 1, 0, '#7a3f5a') + veil(`M${x + w * 0.62},${y} h${w * 0.38} v${128 - y} h${-w * 0.38}Z`, '#2a2a7a', 0.25) + p(range(4, (j) => range(Math.floor((w - 1) / 7), (i) => `M${x + 2 + i * 7},${y + 5 + j * 11} h4.4 v6.4 h-4.4Z`)), q, 0.6, '#7a3f5a') + r(x - 1, y - 1.6, w + 2, 2.8, lite(col, 0.55), 0.7, 0, '#7a3f5a') + l(range(4, (j) => `M${x + 1.4},${y + 12.6 + j * 11} h${w - 3}`), lite(col, 0.5), 0.8);
  sky += flat(66, 46, 18, '#f59a7a', '#7a4a80') + flat(84, 38, 18, '#ffd07a', '#8a5470') + flat(220, 42, 22, '#7fd0c0', '#3f6a80');

  // ---- the gate: ochre plaster, brick panels, an engine carved over the arch
  const O = '#ffc04a', OD = '#c97a1c', OL = '#fff0b8', brick = bricks(s, '#d2603a', { w: 5, h: 2.6, seed: 8 });
  const pier = (x) => r(x, 40, 20, 88, O, 2.2) + r(x + 13, 41, 6, 86, OD, 0, 0, INK, 'opacity=".5"') + r(x + 4, 52, 12, 26, brick, 1) + r(x + 4, 84, 12, 30, brick, 1) + r(x - 2, 38, 24, 5, OL, 1.6) + r(x - 1, 78.6, 22, 3.6, OL, 1.1) + p(`M${x + 6},38 l1,-4 q-5,-4 -2,-9 h10 q3,5 -2,9 l1,4Z`, OL, 1.6) + veil(`M${x + 11},25 h4 q3,5 -2,9 l1,4 h-3Z`, OD, 0.6) + r(x + 3.6, 23, 12.8, 2.6, O, 1.1) + p(`M${x + 7},23 q3,-8 6,0Z`, C.par, 1.1);
  let gate = s.form('M118,128 V36 H126 V30 H138 C142,17 150,12 160,12 C170,12 178,17 182,30 H194 V36 H202 V128Z', O, [veil('M186,30 H204 V130 H186Z', OD, 0.55), r(116, 36, 90, 3.4, OL, 1), dots(list(20, (i) => [120 + i * 4.3, 42]), 2, OD), l('M128,33 H140 M180,33 H192', OL, 1.4), l('M142,30 C146,20 152,15.6 160,15.6 C168,15.6 174,20 178,30', OL, 1.6), l('M118,46 H202', OD, 0.8)], 2.6);
  gate += at(160, 27, 1, 0, p('M-11,4 V-2 H-3 V-6 H5 V4Z M5,-1 H11 L13,4 H5Z', OD, 1.2), r(-9, -6, 2.6, 4, OD, 1), r(-4, -7.6, 10, 2, OL, 0.9), r(-1, -4, 4, 3.4, C.cob, 0.7), c(-7, 5, 2.4, OL, 1) + c(0, 5, 2.4, OL, 1) + c(8, 5, 2.4, OL, 1), l('M-8,-7 q-2,-3 1,-4 q3,-1 2,-3', '#fff', 1.4)) + p('M134,128 V78 A26,26 0 0 1 186,78 V128Z', '#ffe2a0', 2.4) + p('M138,128 V80 H152 V128Z', '#e88a6a', 0.8, '#9a4a3a') + p('M168,128 V74 H183 V128Z', '#7fc8d8', 0.8, '#3f6a80') + l('M141,86 h8 M141,92 h8 M171,82 h9 M171,88 h9', '#fff', 1.4) + l('M134,80 A26,26 0 0 1 186,80', OL, 3) + l(range(9, (i) => { const a = Math.PI + (i + 0.5) * 0.349; return `M${160 + Math.cos(a) * 24.6},${78 + Math.sin(a) * 24.6} L${160 + Math.cos(a) * 28},${78 + Math.sin(a) * 28}`; }), OD, 1.2);
  gate += pier(98) + pier(202);
  const flags = l('M66,44 Q86,54 108,42 M212,42 Q226,52 244,44', INK, 0.8) + p(range(6, (i) => { const x = 70 + i * 6.4, y = 46.4 + Math.sin((i + 0.6) / 6 * 3.14) * 3; return `M${x},${y} h5 l-2.5,5.4Z`; }), C.ver, 0.6) + p('M218,45 h5 l-2.5,5.4Z M225,47 h5 l-2.5,5.4Z M232,47 h5 l-2.5,5.4Z', C.par, 0.6);

  // ---- ground and the white-sheeted platform of the shop
  const ground = r(-2, 122, 244, 62, s.lin([[0, '#ffc07a'], [1, '#e07f4a']])) + l('M-2,122 H242', INK, 1.6) + l(range(10, () => `M${80 + rand() * 150},${134 + rand() * 10} h${5 + rand() * 8}`), '#b8623e', 0.9) + range(4, (i) => e(136 + i * 24, 137, 13, 2.6, '#8a2f5a', 0, INK, 0, 'opacity=".4"'));
  const FB = [C.teal, C.gold, C.par, '#8d55d8', C.ver, C.cream, C.cob, C.mar];
  let shop = r(-4, -4, 72, 140, '#5a1f48', 2.4) + r(-4, 0, 70, 7, C.woodL, 1.6) + range(5, (j) => range(6, (i) => roll(3 + i * 11.4 + (j % 2) * 3, 16 + j * 16, 6.2, FB[(i * 3 + j * 5) % 8], 1)) + r(-4, 22.4 + j * 16, 70, 2.6, C.woodL, 1)) + r(-4, -4, 72, 140, '#3a1040', 0, 0, INK, 'opacity=".34"') + r(62, -4, 7, 140, C.wood, 1.8) + l('M64.4,0 V128', C.woodL, 1.2);
  const shade = awning(s, -10, -5, 92, 14, C.par, C.cream, { n: 9, slant: 3, drop: 6, w: 2.4 });
  const fold = (x, y, w, col) => p(`M${x},${y} q-2,-3 0,-5.6 h${w} q2,2.6 0,5.6Z`, col, 1.3) + l(`M${x + 1},${y - 2.8} h${w - 2}`, dark(col, 0.35), 0.7) + l(`M${x + 2},${y - 4.4} h${w * 0.4}`, '#fff', 0.8);
  const counter = p('M-4,122 H112 L118,134 H-4Z', '#fffaf0', 2.4) + p('M-4,134 H118 V184 H-4Z', '#d9417f', 2.4) + strip(s, -4, 136, 122, C.cob, C.gold, C.ver, 6) + range(4, (i) => s.put(bloom(s, C.gold, C.cream, C.cob), 14 + i * 30, 158, 0.86)) + range(3, (i) => p(`M${29 + i * 30},150 q5,8 0,16 q-5,-8 0,-16Z`, C.par, 0.9)) + strip(s, -4, 173, 122, C.cob, C.gold, C.ver, 6) + l('M4,126 h40 M60,128 h44', '#d8c0d8', 1);
  const piles = fold(6, 124, 26, C.cob) + fold(7, 118.4, 25, C.gold) + fold(6, 112.8, 26, C.par) + fold(8, 107.2, 23, C.ver) + fold(88, 129, 22, '#8d55d8') + fold(89, 123.4, 21, C.teal) + fold(88, 117.8, 22, C.mar);
  const cat = at(20, 101.6, 0.72, 0, catAsleep(s, '#fff3da', '#c79f74'));

  // ---- the cloth merchant with his hennaed beard
  const kur = '#fff6e4', kurD = '#c9ab88';
  const suit = (fill, col, d) => s.form('M42,72 C48,66 72,66 80,73 C88,84 90,104 92,126 H30 C32,104 34,84 42,72Z', fill, [col === fill ? '' : r(28, 62, 68, 66, col), veil('M72,64 C84,78 82,106 84,128 H96 V64Z', d, 0.6), l('M50,92 q-2,18 -3,34 M72,92 q3,18 3,34', d, 1.2)], 2.8);
  const waist = p('M42,72 L54,69 L59,122 L33,122 C34,100 36,82 42,72Z M80,73 L68,69 L63,122 L91,122 C89,100 87,84 80,73Z', '#2f3f9a', 1.8) + veil('M80,73 L72,70 L70,122 H91 C89,100 87,84 80,73Z', '#141d5a', 0.5) + l('M54,70 L59,121 M68,70 L63,121', C.gold, 1.4) + r(70, 98, 11, 8, '#1d2a6a', 1, 1) + l('M73,98 v-5 M76.6,98 v-6', C.ver, 1.6);
  const tape = l('M48,70 C46,86 47,96 50,106 M73,70 C76,86 75,92 73,100', INK, 5) + l('M48,70 C46,86 47,96 50,106 M73,70 C76,86 75,92 73,100', C.gold, 3) + l('M48,70 C46,86 47,96 50,106 M73,70 C76,86 75,92 73,100', INK, 3, 'stroke-dasharray=".6 2.2" stroke-linecap="butt"');
  const HEN = '#d8571c';
  const beard = p('M-8.4,1 C-8,8 -5,7 -2,7.6 C0,12.4 6.4,12.4 8,7.8 L10.2,4 C11,12 7,19 1.6,19.6 C-5,19 -9.4,11 -8.4,1Z', HEN, 1.4) + l('M-5,9 q1,5 4,7.6 M1.6,14 v4 M7,11 q-.6,3.4 -2.6,5.6', '#ffa25a', 0.8);
  const thaanwala = (o) => head(s, { x: 60, y: 47, s: 1.14, dir: 1, light: 1, skin: SKIN.tan, eyes: 'happy', mouth: 'grin', mo: 'thick', hairC: HEN, hair: 'short', w: 2, under: '', extra: '', face: beard + MOUTHS(o?.mouth), over: l('M-9,-6 L-1,-9', INK, 2.6) + l('M-9,-6 L-1,-9', C.gold, 1.4), ...o });
  const neck = p('M53,58 h13 l2,9 q-8,7 -17,0Z', SKIN.tan[1], 1.4);
  const sleeves = (col, d) => [limb([[46, 78], [66, 92], [98, 79]], 9.6, col, { shade: d, hi: '#fffdf4' }), limb([[78, 77], [90, 70], [97, 58]], 9.6, col, { shade: d, hi: '#fffdf4' })];
  const fists = palm(s, 98, 80, 1, -16, 'grip', SKIN.tan, 1.3) + palm(s, 97, 59, 1, -50, 'grip', SKIN.tan, 1.3);

  // ---- the flying cloth and the roll at its end
  const WAVE = 'M101,68 C114,40 128,40 143,53 S174,66 190,51 S212,40 222,50';
  const cloth = [ribbon(WAVE, print, PK, 21), at(223, 53, 1, 12, p('M-5,-13 H9 Q13,0 9,13 H-5Z', PK, 2.4) + p('M-5,-13 H9 Q13,0 9,13 H-5Z', print) + e(-5, 0, 5, 13, lite(PK, 0.35), 2) + e(-5, 0, 2.6, 7, 'none', 1, PKD) + e(-5, 0, 1.4, 3.4, C.woodL, 0.9)), l('M111,37 q4,-4 9,-4.6 M176,72 q5,0 9,-3 M206,34.6 q5,-3 9,-2', '#fff', 1.6)];

  // ---- the whole family has come for one suit
  const kin = (o, same) => figure(s, { y: 137, k: 0.92, light: 1, w: 2.2, ...o, ...(same ? { top: PK, fill: print, sleeve: print, bottom: '#ffd0e2', vest: undefined, scarf: undefined, trim: C.gold, ...o.same } : {}), head: { ...o.head, ...(same ? o.glad : {}) } });
  const FAMILY = [
    { x: 134, skin: SKIN.brown, top: C.teal, bottom: C.cream, front: [14, -42, 15, -56, 'point', -70], back: [-13, -30, -5, -25, 'grip', 20], head: { mo: 'curl', hair: 'short', eyes: 'open', gaze: [0.5, -0.9], mouth: 'grin', brow: 1, hairC: '#241512' }, glad: { eyes: 'happy' } },
    { x: 160, skin: SKIN.wheat, top: C.gold, bottom: C.par, trim: C.ver, dir: -1, front: [12, -32, 6, -40, 'grip', -110], back: [-12, -30, -10, -21, 'grip'], head: { fem: true, hair: parting, over: veilOver(C.par), eyes: 'open', gaze: [0.6, -0.9], mouth: 'lips', brow: 0.6, hairC: '#2a1712' }, glad: { over: veilOver(PK), eyes: 'happy', mouth: 'lipgrin' } },
    { x: 186, skin: SKIN.tan, top: '#f4ead8', bottom: '#d8c8b0', vest: '#7a4a2a', dir: -1, front: [13, -28, 13, -22, 'grip', 60], back: [-12, -30, -9, -20, 'grip'], hold: l('M1,-4 V22', INK, 3.4) + l('M1,-4 V22', C.woodL, 1.8) + l('M1,-4 q-5,-4 -7,1', INK, 3.2) + l('M1,-4 q-5,-4 -7,1', C.woodL, 1.6), head: { hair: 'side', hairC: '#efe6dc', eyes: 'half', gaze: [0.6, -0.7], mouth: 'flat', mo: 'thick', brow: -1.4, over: l('M2.6,-.4 h1', INK, 1.4) + c(-1.2, -0.2, 3.9, 'none', 1.6) + c(6.8, -0.4, 3.5, 'none', 1.6) }, glad: { eyes: 'happy', mouth: 'grin', brow: 1 } },
  ];
  const TAILS = p('M-9,-6 C-17,-13 -21,-6 -17,3 Q-13,3 -10,0Z', '#2a1712', 1.8) + e(-10.4, -5, 2.2, 2.4, C.ver, 1) + p('M9,-9 C15,-17 21,-11 19,-2 Q14,0 11,-3Z', '#2a1712', 1.8) + e(10.6, -8, 2.2, 2.4, C.ver, 1);
  FAMILY.push({ x: 209, y: 138, k: 0.64, w: 2.8, skin: SKIN.wheat, top: '#8d55d8', bottom: C.gold, dir: -1, front: [13, -46, 12, -60, 'open', -90], back: [-13, -46, -12, -60, 'open', -90], head: { hair: 'fringe', hairC: '#2a1712', under: TAILS, eyes: 'wide', gaze: [0.4, -1], mouth: 'grin', s: 0.8, y: -54 }, glad: { eyes: 'happy' } });
  // a street dog who came for the shade
  const dog = (coat = '') => at(113, 133, 1, 0, l('M-9,-6 q-6,-2 -6,-8', INK, 5) + l('M-9,-6 q-6,-2 -6,-8', '#e8b070', 2.6) + s.form('M-10,0 C-11,-10 -5,-17 1,-18 L7,-14 C8,-8 8,-4 8,0Z', '#e8b070', [veil('M2,-18 H10 V0 H2Z', '#a0622a', 0.4), coat], 2) + l('M4,0 V-7 M8,0 h3 M-2,0 q-1,-5 -5,-6', INK, 1.4) + s.form('M-5,-18 C-6,-26 0,-29 5,-28 C9,-27 11,-24 16,-23 Q18,-20 14,-18.6 C10,-17 8,-14 3,-14 C-1,-14 -4,-15 -5,-18Z', '#e8b070', [p('M10,-24 H18 V-18 H9 Q8,-22 10,-24Z', '#fff3da')], 2) + p('M-3,-26 C-8,-26 -9,-19 -6,-15 C-3,-17 -1,-22 -1,-25Z', '#a0622a', 1.6) + c(15.4, -22, 1.5, INK) + l('M14,-19 Q11,-18 9,-19.4', INK, 1) + p('M10.6,-18.4 q2,3.6 -.6,4.4 q-2,-1 -1,-4Z', '#ff7a8a', 0.9) + c(6.6, -23, 1.3, INK) + c(7, -23.4, 0.5, '#fff'));

  const dove = (x, y, k, col, d) => at(x, y, [d * k, k], 0, p('M-9,-3 L-14,-5 L-13,-1 L-7,1 C-3,4 5,3 6,-3 C7,-6 7,-8 9,-9 L6,-12 C2,-12 1,-8 -1,-6Z', col, 1.6), p('M-8,-2 C-4,-6 1,-5 2,-2 C-1,1 -5,1 -8,-2Z', dark(col, 0.25), 0.8), l('M2,-7 q2,2 4,1', '#5fd0a0', 1.2), p('M8.6,-10 l3.4,1.4 l-3.4,1Z', C.mar, 0.8), c(6, -9.6, 0.9, INK), l('M-1,2.6 v3 M2,2.4 v3', '#d8571c', 1.2));
  const doves = dove(140, 152, 0.8, '#c9d4f0', 1) + dove(196, 153, 0.74, '#fff6e4', -1) + dove(190, 27.4, 0.52, '#c9d4f0', -1) + dove(149, 12.6, 0.5, '#fff6e4', 1);
  const snips = p('M164,150 l7,-2 l2,5 l-6,3Z', PK, 1) + p('M176,158 l6,1 l-1,5 l-6,-1Z', C.teal, 1) + p('M214,150 l6,-3 l3,4 l-5,4Z', C.par, 1) + p('M150,164 l6,-2 l3,4 l-7,3Z', C.gold, 1) + at(206, 164, 1, -12, r(-5, -6, 10, 12, C.cob, 1.2) + l('M-5,-3 h10 M-5,0 h10 M-5,3 h10', '#a8c0ff', 0.8) + r(-6.4, -8, 12.8, 2.6, C.woodL, 1, 1) + r(-6.4, 5.4, 12.8, 2.6, C.woodL, 1, 1), l('M5,2 q10,2 12,8 q3,6 12,2', C.cob, 1));
  const shears = at(62, 128, 1, 10, l('M-3,0 L16,-4 M-3,-4 L16,1', INK, 3.4) + l('M-3,0 L16,-4 M-3,-4 L16,1', '#dfe6f2', 1.8) + c(-6, 1.4, 3, 'none', 2.4) + c(-6, -5, 3, 'none', 2.4) + c(-6, 1.4, 3, 'none', 1.1, C.ver) + c(-6, -5, 3, 'none', 1.1, C.ver));
  const scene = [sky, gate, flags, ground, snips, doves], stall = [counter, shears, cat, piles];
  if (!joke) return [[scene, FAMILY.map((o) => kin(o)), dog(), shop, suit(kur, kur, kurD), neck, waist, tape, thaanwala(), stall, cloth, sleeves(kur, kurD), fists, shade]];

  // ---- the joke: one roll dresses the whole family, the dog, a cloud and finally the merchant himself
  const bundle = [
    // elbows, feet and a tail stick out of the parcel
    l('M118,112 L104,104 M222,104 L234,95 M140,136 V143 M168,136 V144 M198,136 V143', INK, 8) + l('M118,112 L104,104 M222,104 L234,95', SKIN.brown[0], 4.6) + l('M140,136 V143 M168,136 V144 M198,136 V143', C.cream, 4.6) + p('M135,142 h11 q3,4 0,5 h-11Z M163,143 h11 q3,4 0,5 h-11Z M193,142 h11 q3,4 0,5 h-11Z', '#5a2a18', 1.6),
    s.form('M122,136 C106,118 108,92 124,82 C132,68 146,72 152,76 C160,66 176,66 182,77 C194,70 206,76 208,86 C224,94 226,120 214,136 Q168,146 122,136Z', PK, [r(100, 60, 130, 90, print), l('M108,100 Q160,82 224,108 M112,122 Q166,102 222,128 M118,86 Q160,66 214,90', INK, 5), l('M108,100 Q160,82 224,108 M112,122 Q166,102 222,128 M118,86 Q160,66 214,90', C.gold, 2.6), veil('M196,64 C216,90 214,120 204,146 H236 V64Z', PKD, 0.5), l('M120,96 q4,-9 12,-11', '#fff', 2)], 3.2),
  ];
  const tube = p('M98,72 L128,52 L132,58 L102,78Z', C.woodL, 2) + e(130, 55, 2.4, 4, '#5a2a18', 1.4, INK, -34) + l('M103,73 L124,59', '#ffd9a0', 1.2) + p('M112,69 l7,-4.6 q3,5 1,12 q-3,-3 -5,0 q-1,-4 -3,-7.4Z', PK, 1.2) + p('M112,69 l7,-4.6 q3,5 1,12 q-3,-3 -5,0 q-1,-4 -3,-7.4Z', print);
  const pinkCloud = p('M0,0 C-9,0 -10,-9 -1,-10 C-1,-18 11,-20 14,-13 C20,-21 32,-16 30,-8 C40,-9 42,1 33,1Z', print, 1.6);
  return [[scene, mv('on', 2.05, at(114, 12, 0.5, 0, pinkCloud)), FAMILY.map((o) => mv('off', 0.85, kin(o))), FAMILY.map((o, i) => mv('jump', 1.45 + i * 0.07, kin(o, true))), mv('off', 1.45, dog()), mv('jump', 1.6, dog(r(-14, -20, 26, 22, print))), shop,
    mv('off', 2.05, suit(kur, kur, kurD), neck, waist), mv('on', 2.05, suit(PK, print, PKD), neck), tape, mv('off', 0.9, thaanwala()), mv('on', 0.9, mv('off', 2.05, thaanwala({ eyes: 'wide', gaze: [0.8, 0.4], brow: 2.6, mouth: 'o' }))), mv('on', 2.05, thaanwala()), stall, mv('on', 2.05, at(20, 101.6, 0.72, 0, l('M-8,-7 Q0,-11 9,-6', INK, 6) + l('M-8,-7 Q0,-11 9,-6', PK, 4) + l('M-8,-7 Q0,-11 9,-6', print, 4))),
    mv('whip', undefined, cloth), mv('bundle', undefined, mv('wrig', undefined, bundle)), mv('on', 1.45, mv('off', 1.95, burst(168, 100, 60, 70, 14, C.gold, 2.4))),
    mv('on', 0.9, tube), mv('off', 2.05, sleeves(kur, kurD)), mv('on', 2.05, sleeves(print, PKD)), fists, shade],
    `.whip{transform-origin:100px 68px;animation:whip .62s .35s ease-in both}@keyframes whip{25%{transform:rotate(-12deg) scaleY(1.1)}70%{transform:rotate(16deg) scale(1.04,1.7);opacity:1}100%{transform:translate(20px,20px) rotate(24deg) scale(.86,1.5);opacity:0}}
    .bundle{animation:bundle .66s .85s both}@keyframes bundle{0%{opacity:0;transform:translate(0,-6px)}12%,99%{opacity:1;transform:none}100%{opacity:0}}
    .wrig{transform-origin:168px 138px;animation:wrig .2s .92s 2.5 linear both}@keyframes wrig{25%{transform:rotate(3deg) scale(1.03,.96)}75%{transform:rotate(-3deg) scale(.97,1.04)}}
    .jump{transform-box:fill-box;transform-origin:50% 100%;animation:jump .5s var(--d) both}@keyframes jump{0%{opacity:0;transform:scale(1.1,.7)}1%{opacity:1}45%{transform:translateY(-9px) scale(.96,1.06)}75%{transform:scale(1.05,.95)}100%{transform:none}}`];
}
/** The beard covers the painted mouth, so it is drawn again on top. */
const MOUTHS = (kind = 'grin') => (kind === 'grin' ? p('M-.8,7.2 Q3.6,8.4 7.4,6.8 Q6.8,11.8 3.2,11.8 Q0,11.6 -.8,7.2Z', '#7a1720', 0.8) + p('M-.4,7.6 Q3.6,8.7 7.1,7.1 L6.7,8.9 Q3.4,10 .2,9.2Z', '#fffaf0') : e(3.6, 10, 2.4, 3, '#5d1018', 1) + e(3.6, 11.4, 1.3, 0.9, '#e5596a'));
paint('faisalabad-rail-bazaar', rail);

// ---------- Susan Road: two uncles, one dinner bill, neon night ----------
function susan(s, joke) {
  const rand = rng(67);
  const neon = (d, col) => l(d, col, 5.4, 'opacity=".28"') + l(d, col, 2.4) + l(d, '#fff', 0.9);
  // ---- night, stars and a moon that is clearly a naan
  let back = r(0, 0, 240, 120, s.lin([[0, '#0d1252'], [0.45, '#4a1f8f'], [0.8, '#d83a92'], [1, '#ff8a5a']])) + dots(list(26, () => [rand() * 240, rand() * 40]), 1.1, '#fff6d0') + c(148, 14, 15, s.glow('#ffe28a')) + c(148, 14, 8.6, '#ffd98a', 1.6) + dots([[145, 11], [151, 12], [147, 17], [152, 18]], 2, '#d98a3a') + l('M142.6,11 q2,-4 6,-4.4', '#fff8dc', 1);
  const plaza = (x, y, w, col, lit, cols, rows, gy = 9) => r(x, y, w, 116 - y, col, 1.6) + veil(`M${x + w * 0.7},${y} h${w * 0.3} v${116 - y} h${-w * 0.3}Z`, '#0a0838', 0.4) + range(rows, (j) => range(cols, (i) => { const q = (w - 4) / cols; return r(x + 3 + i * q, y + 5 + j * gy, q - 2, gy - 3.6, (i * 3 + j * 5 + cols) % 4 ? lit : '#2a1a66', 0.7); })) + r(x - 1.4, y - 2, w + 2.8, 3.4, lite(col, 0.4), 1);
  back += plaza(-4, 30, 26, '#3a2f9a', '#ffd76a', 3, 9) + plaza(22, 12, 22, '#7a2f9f', '#ffb0d8', 3, 11) + plaza(66, 22, 26, '#2f4fb8', '#a8f0ff', 3, 10) + plaza(94, 4, 22, '#a8327f', '#ffe08a', 3, 12) + plaza(124, 28, 22, '#4a2f9f', '#ffc06a', 3, 9) + plaza(146, 34, 24, '#1f7a9a', '#ffe9a8', 3, 8) + plaza(204, 8, 24, '#8a2f8f', '#a8e8ff', 3, 11) + plaza(226, 26, 20, '#3a3fa8', '#ffb07a', 2, 9);
  // neon shop signs: ice cream, burger, tea, a fish that has seen the menu
  const sign = (x, y, w, h, ...k) => at(x, y, 1, 0, r(-w / 2, -h / 2, w, h, '#170c3f', 1.8, 3), k);
  back += sign(79, 30, 24, 28, neon('M-5,-1 L0,10 L5,-1Z', '#ffb03a'), neon('M-6,-2 C-8,-11 8,-11 6,-2 M-2,-9 q2,-3 4,0', '#ff5fae')) + sign(161, 39, 26, 19, neon('M-9,-2 C-9,-9 9,-9 9,-2Z', '#ffb03a'), neon('M-10,1.4 q2.5,2.4 5,0 t5,0 t5,0 t5,0', '#5fffa0'), neon('M-9,5 H9', '#ff6a5a')) + sign(108, 18, 20, 22, neon('M-6,-1 H5 V4 Q5,7 2,7 H-3 Q-6,7 -6,4Z M5,0 q4,0 4,2.4 q0,2 -4,2', '#5fe8ff'), neon('M-3,-4 q2,-2 0,-4 M2,-4 q2,-2 0,-4', '#fff0a0')) + sign(218, 34, 26, 16, neon('M-9,0 C-5,-7 3,-7 6,0 C3,7 -5,7 -9,0Z M6,0 l4,-4 v8Z', '#5fffd8'), c(-4.6, -1.4, 1.6, 'none', 1.1, '#fff'));
  const COLS = { cols: [C.gold, C.rani, '#5fe8ff', '#7fffa0'], s: 0.8, glow: 5 };
  back += bulbs(s, -4, 20, 66, 12, 7, 7, COLS) + bulbs(s, 118, 20, 206, 14, 7, 8, COLS) + bulbs(s, 206, 14, 246, 20, 4, 4, COLS);

  // ---- the road, bumper to bumper
  const beam = s.glow('#fff3b0');
  const car = (x, y, k, col) => at(x, y, k, 0, p('M-11,-9 L-8,-17 Q0,-19 8,-17 L11,-9Z', '#241f5c', 1.8) + l('M-7,-11 L-5,-15 M0,-10 h5', '#8fd0ff', 1.2) + p('M-15,-9 Q0,-12 15,-9 Q17,-3 16,3 H-16 Q-17,-3 -15,-9Z', col, 2) + l('M-12,-7 Q0,-9.6 12,-7', lite(col, 0.55), 1.2) + r(-6, -4, 12, 4.4, '#241f3a', 1, 1) + l('M-5,-2 H5', '#c9d4f0', 0.8) + r(-15, 3, 6, 4, INK) + r(9, 3, 6, 4, INK) + c(-11, -3, 9, beam) + c(11, -3, 9, beam) + c(-11, -3, 2.8, '#fffbe0', 1.2) + c(11, -3, 2.8, '#fffbe0', 1.2));
  const road = r(-2, 86, 244, 34, '#33246e') + l('M-2,86 H242', INK, 1.4) + car(92, 76, 0.62, C.gold) + car(152, 77, 0.66, C.par) + car(118, 80, 0.5, C.cob) + car(82, 92, 0.94, C.ver) + car(164, 93, 0.96, '#8d55d8');

  // ---- the waiter, who has been standing there since nine o'clock
  const wt = SKIN.brown;
  const waiter = [s.form('M98,72 C104,66 136,66 142,72 C148,82 148,100 148,120 H92 C92,100 92,82 98,72Z', '#fffaf0', [p('M98,70 L112,66 L119,92 L112,122 H88 C88,100 90,82 98,70Z M142,70 L128,66 L121,92 L128,122 H152 C152,100 150,82 142,70Z', C.ver, 1.4), veil('M134,64 H156 V124 H138Z', C.verD, 0.6), dots([[120, 90], [120, 98]], 1.8, INK)], 2.4), p('M114,58 h12 l1.4,9 q-7,5 -15,0Z', wt[1], 1.3), p('M120,71 L111,66.6 V75.6Z M120,71 L129,66.6 V75.6Z', '#1f1a4a', 1.4) + c(120, 71, 1.8, C.gold, 0.8)];
  const waiterHead = (o) => head(s, { x: 120, y: 48, s: 0.94, dir: 1, light: -1, skin: wt, eyes: 'half', gaze: [0.2, 0.7], brow: -0.4, mouth: 'flat', mo: 'thin', hairC: '#1c1220', hair: 'fringe', w: 1.9, over: l('M-11.4,-3.6 L-4,-6.4', INK, 2.8) + l('M-11.4,-3.6 L-4,-6.4', C.gold, 1.4), ...o });
  const tray = limb([[140, 78], [156, 84], [150, 66]], 7, '#fffaf0', { shade: '#b9a8c8' }) + palm(s, 150, 65, 0.8, -90, 'open', wt, 1.2) + e(150, 60, 17, 3.6, '#c9d4f0', 1.8) + e(150, 59.4, 13, 2, '#eef4ff', 0.7) + p('M139,59 q-1,-6 1,-7 h7 q2,1 1,7Z', C.teal, 1.3) + l('M141,54 v3 M144.6,54 v3', '#c8fbff', 0.9) + p('M151,59.4 q-2,-4 -1,-6 h11 q1,2 -1,6Z', '#fffaf0', 1.3) + dots([[153, 53], [155.4, 52.2], [157.8, 53], [156, 53.6]], 2, C.par, 0.5);

  // ---- two very generous uncles
  const L = SKIN.tan, R = SKIN.wheat;
  const kurta = s.form('M18,80 C28,70 62,69 74,80 C88,94 92,116 88,140 H-6 C-6,114 4,92 18,80Z', C.gold, [veil('M66,70 C86,94 84,120 82,142 H98 V70Z', '#c8780c', 0.6), p('M18,78 L36,72 L42,140 H-8 C-8,112 2,92 18,78Z M74,78 L58,72 L54,140 H92 C92,112 90,94 74,78Z', C.cob, 2), veil('M74,78 L64,74 L70,140 H96 V84Z', C.cobD, 0.7), l('M36,73 L42,139 M58,73 L54,139', '#a8c0ff', 1.2), dots([[48, 92], [48, 102], [48, 112]], 2.2, C.ver, 0.7), range(6, (i) => c(8 + (i % 2) * 14 + Math.floor(i / 2) * 3, 100 + i * 5, 1.6, C.gold)), r(12, 104, 14, 9, C.cobD, 1.1, 1), p('M14,104 v-5 l4,3 l3,-4 l3,6Z', C.rani, 1)], 3.4) + p('M39,64 h16 l2,10 q-10,8 -20,0Z', L[1], 1.6) + p('M35,72 Q47,84 60,72 L62,77 Q48,92 33,77Z', lite(C.gold, 0.5), 1.4);
  const shirt = s.form('M222,80 C212,70 178,69 166,80 C152,94 148,116 152,140 H246 C246,114 236,92 222,80Z', C.teal, [veil('M212,70 C232,94 234,120 232,142 H250 V70Z', '#0a4a66', 0.6), l(range(8, (i) => `M${158 + i * 11},70 V142`), '#7fe8f0', 0.9), l(range(6, (i) => `M146,${84 + i * 10} H248`), '#0f7f98', 0.9), l('M194,82 V140', '#0a4a66', 1.6), dots([[194, 92], [194, 104]], 2.2, '#fffaf0', 0.6), r(202, 96, 14, 12, '#128aa0', 1.2, 1), l('M206,96 v-4 M210,96 v-5', C.ver, 1.8), l('M206,96 v-4', C.gold, 1.8)], 3.4) + p('M185,64 h16 l2,10 q-10,8 -20,0Z', R[1], 1.6) + p('M193,82 L180,71 L177,80 L188,88Z M193,82 L206,71 L209,80 L199,88Z', '#5fd8e8', 1.4);
  const uncleL = (o) => head(s, { x: 48, y: 51, s: 1.28, dir: 1, light: 1, skin: L, eyes: 'happy', brow: 1.4, mouth: 'grin', mo: 'curl', hairC: '#2a1712', hair: 'short', w: 2.1, ...o });
  const uncleR = (o) => head(s, { x: 191, y: 51, s: 1.28, dir: -1, light: 1, skin: R, eyes: 'happy', brow: 1.4, mouth: 'grin', mo: 'thick', hairC: '#d8d0dc', hair: 'side', w: 2.1, over: c(-1.4, -0.4, 4.1, 'none', 1.6) + c(6.8, -0.4, 3.7, 'none', 1.6) + l('M2.7,-.6 h.6 M-5.4,-1 L-10,-2', INK, 1.5), ...o });
  const sl = { shade: '#c8780c', hi: '#fff3b8' }, sr = { shade: '#0a6a80', hi: '#a8f4ff' };
  const chest = limb([[20, 88], [8, 112], [40, 104]], 11, C.gold, sl) + palm(s, 42, 103, 1.1, -10, 'open', L, 1.4);
  const wallet = (open) => at(219, 66, 1, 8, open
    ? p('M-13,-6 L0,-2 L13,-6 V8 L0,12 L-13,8Z', '#a8522a', 2) + p('M-11,-4 L0,-.4 L11,-4 L11,0 L0,4 L-11,0Z', '#4a1f14', 1) + l('M0,3 V12', '#5a2a14', 1.2) + l('M-9,1 q4,5 7,3 M2,5 q4,1 7,-4', '#fff', 0.6)
    : p('M-9,-6 H9 V7 H-9Z', '#a8522a', 2) + p('M-7,-6 v-5 h6 v5Z M0,-6 v-7 h6 v7Z', '#8fe0a0', 1.2) + l('M-7,4.4 H7', '#ffb07a', 1, 'stroke-dasharray="1.6 1.2"') + c(5, 0, 1.4, C.gold, 0.7));
  const lift = (open) => limb([[220, 90], [236, 100], [221, 78]], 11, C.teal, sr) + wallet(open) + palm(s, 221, 77, 1.05, -96, 'grip', R, 1.4);
  const gripL = limb([[68, 86], [66, 108], [84, 98]], 11, C.gold, sl) + palm(s, 85, 97, 1.1, -8, 'grip', L, 1.4);
  const gripR = limb([[172, 86], [174, 108], [156, 98]], 11, C.teal, sr) + palm(s, 155, 97, 1.1, 188, 'grip', R, 1.4);
  const bill = p('M84,86 Q120,92 156,86 L157,104 Q120,111 83,104Z', '#fffaf0', 2.2) + p('M150,87.4 L156,86 L157,104 L150,105.6Z M84,86 L90,87.4 L90,105.6 L83,104Z', '#d8c8e0') + l('M96,92 q6,1 14,1.4 M96,96 q8,1 18,1.4 M96,100 q6,1 12,1.2', '#5a4a8a', 1.2) + l('M128,93 h8 M126,97 h10', '#5a4a8a', 1.2) + l('M124,101.6 q8,0 14,-1', C.ver, 2.2) + c(144, 97, 3.4, 'none', 1, C.rani) + l('M142.4,97 l1.2,1.4 l2.2,-3', C.rani, 1);

  // ---- the dinner itself
  const check = s.pat(12, 8, r(0, 0, 12, 8, '#fff3da') + r(0, 0, 6, 4, '#ff6a5a') + r(6, 4, 6, 4, '#ff6a5a'));
  const table = p('M-4,113 H244 V136 H-4Z', check, 2.2) + p('M-4,113 H244 V118 H-4Z', '#5a1f6a', 0, INK, 'opacity=".25"') + p('M-4,136 H244 V184 H-4Z', '#5a2fae', 2.4) + strip(s, -4, 137.4, 248, C.ver, C.gold, C.par, 6) + p(range(13, (i) => `M${-6 + i * 20},144 q10,15 20,0Z`), C.rani, 1.4) + dots(list(13, (i) => [4 + i * 20, 147.6]), 2.4, C.gold, 0.6) + range(6, (i) => s.put(bloom(s, C.gold, C.cream, C.ver), 14 + i * 42, 168, 0.72)) + p(range(6, (i) => `M${35 + i * 42},160 l6,8 l-6,8 l-6,-8Z`), C.teal, 1.1);
  const karahi = at(120, 122, 1, 0, l('M-24,-1 q-7,-5 -1,-7 M24,-1 q7,-5 1,-7', INK, 4) + l('M-24,-1 q-7,-5 -1,-7 M24,-1 q7,-5 1,-7', '#8d8ab0', 1.6) + p('M-25,-2 C-23,12 -10,14 0,14 C10,14 23,12 25,-2Z', '#2f2a48', 2.4) + l('M-19,5 q4,5 10,6', '#8d8ab0', 1.4) + e(0, -2, 25, 6.4, '#3f3a5e', 2) + e(0, -2, 21.6, 4.8, '#e8571c', 1) + e(-4, -3, 14, 2.4, '#ffa02a') + p('M-14,-3 q5,-6 11,-1 q-4,4 -11,1Z M2,-2 q6,-6 12,0 q-6,4 -12,0Z', '#b8501c', 1.1) + l('M-8,-1 l3,-3 M-2,0 l4,-2 M6,-4 l3,2 M12,-1 l3,-2', '#ffe9a0', 1) + l('M-17,-2 q3,2 6,1 M-1,-5 q3,-2 5,0', C.par, 1.6));
  const naan = (x, y, a) => at(x, y, 1, a, p('M-15,0 C-15,-6 12,-8 16,-1 C15,4 -13,6 -15,0Z', '#ffd08a', 1.7) + dots([[-8, -1], [-2, -3], [4, 0], [9, -3], [-4, 2]], 2.2, '#c8742a') + l('M-10,-3 q4,-2 8,-2', '#fff3cf', 1));
  const drink = (x, y, col, straw) => at(x, y, 1, 0, l('M1,-8 L5,-20 h4', INK, 3) + l('M1,-8 L5,-20 h4', straw, 1.5) + p('M-6,-12 H6 L4.6,6 H-4.6Z', '#dff4ff', 1.8) + p('M-5.4,-8 H5.4 L4.3,5 H-4.3Z', col) + l('M-3,-5 l.6,8', '#fff', 1.2) + r(-2, -7, 4, 3.4, '#ffffff', 0, 0.6, INK, 'opacity=".6"'));
  const food = [karahi, naan(64, 128, -4), naan(66, 124, 5), naan(63, 120, -3), drink(92, 126, C.rani, C.par), drink(36, 127, '#ffb03a', C.ver), drink(206, 127, '#ffb03a', C.rani), at(182, 126, 1, 0, e(0, 1, 17, 5.4, '#fffaf0', 1.8), e(0, 0, 12, 3.2, '#d8ecff', 0.8), range(4, (i) => c(-8 + i * 5, -1, 3, ['#ff5a4a', '#a8e06a', '#ff5a4a', '#a8e06a'][i], 0.9)), l('M-6,-3 q6,-4 12,0', '#e8a0d8', 1.4))];
  const leg = p('M-3,2 C-8,1 -9,-7 -3,-9 C3,-10 6,-5 3,-1 L8,5 q3,-1 3,1.6 q-.4,2 -2.4,1.4 q0,2.4 -2,2 q-2,-1 -.6,-3 L0,1.6Z', '#c8601c', 1.6) + l('M-5,-3 q1,-3 3.4,-3.4', '#ffc07a', 1.2) + p('M3,1 L8,5 q3,-1 3,1.6 q-.4,2 -2.4,1.4 q0,2.4 -2,2 q-2,-1 -.6,-3Z', '#fffaf0', 1);
  const cat = (eyes) => at(152, 133, 1, 0, p('M-11,4 C-13,-4 -12,-13 -10,-17 L-4,-12 Q0,-13 4,-12 L10,-17 C12,-13 13,-4 11,4Z', '#ff9a3c', 2.2) + p('M-8.6,-13 l3,2.6 l-3,2Z M8.6,-13 l-3,2.6 l3,2Z', '#ffc0b0') + l('M-2,-11.6 v3.4 M0,-12 v4 M2,-11.6 v3.4 M-11,-4 h3 M-11,-1 h3 M11,-4 h-3 M11,-1 h-3', '#c8581c', 1.4) + (eyes ? c(-4.6, -4.6, 3.4, '#fffbe0', 1.1) + c(4.6, -4.6, 3.4, '#fffbe0', 1.1) + c(-4.6, -4.6, 1.2, INK) + c(4.6, -4.6, 1.2, INK) : p('M-8,-5 q3.4,-3 6.6,0 q-3.2,3 -6.6,0Z M8,-5 q-3.4,-3 -6.6,0 q3.2,3 6.6,0Z', '#c8ff7a', 1) + c(-5.6, -5, 1.3, INK) + c(3.4, -5, 1.3, INK)) + p('M-1.4,-1.6 h2.8 l-1.4,1.6Z', C.rani, 0.7) + l('M0,0 q-2,2.4 -4,.8 M0,0 q2,2.4 4,.8 M-8,-1 l-7,-1.4 M-8,1 l-7,1 M8,-1 l7,-1.4 M8,1 l7,1', INK, 0.8));
  const paw = l('M146,136 C141,130 142,122 138,117', INK, 8.4) + l('M146,136 C141,130 142,122 138,117', '#ff9a3c', 5) + e(137, 115, 4, 3.4, '#fff3da', 1.6) + l('M135.4,113 v2.4 M138,112.6 v2.6', INK, 0.8);
  const catArm = [paw, at(132, 111, 0.86, -30, leg)];

  const hem = strip(s, -4, 137.4, 248, C.ver, C.gold, C.par, 6), left = [kurta], right = [shirt];
  const scene = [back, road, waiter, tray];
  if (!joke) return [[scene, waiterHead({}), left, right, uncleL({}), uncleR({}), table, food, cat(false), catArm, hem, chest, lift(false), bill, gripL, gripR]];

  // ---- the joke: a tug of war over who may pay, until the bill opens all the way
  const rows = (x, y, n, w, gap) => l(range(n, (i) => `M${x},${y + i * gap} h${w * (0.4 + ((i * 7) % 5) / 14)} M${x + w * 0.76},${y + i * gap} h${w * 0.24}`), '#5a4a8a', 1.3);
  const cols = (x, y, n, gap) => l(range(n, (i) => `M${x + i * gap},${y} v${9 + ((i * 5) % 4) * 1.4} M${x + i * gap},${y + 16} v3.6`), '#5a4a8a', 1.3);
  const fall = p('M98,98 Q120,103 142,98 L140,120 L142,134 L140,152 L142,168 H98 L100,152 L98,134 L100,120Z', '#fffaf0', 2.4) + p('M100,120 Q120,124 140,120 L142,134 Q120,138 98,134Z M100,152 Q120,155 140,152 L142,168 H98Z', '#e4d6ee') + rows(105, 108, 9, 30, 6.4) + l('M106,130 q14,2.4 28,0 M106,148 q14,2.4 28,0', C.ver, 1.8);
  const runL = p('M142,146 H-6 V172 H128 Q142,170 142,146Z', '#fffaf0', 2.4) + p('M110,147.4 q8,12 2,23.4 h14 q14,-2 14.6,-23.4Z', '#e4d6ee') + cols(4, 150, 18, 5.8) + l('M36,149 v20 M72,149 v20', C.ver, 1.8);
  const runR = p('M96,158 H246 V186 H96 Q104,172 96,158Z', '#fffaf0', 2.4) + p('M97,159.4 h16 q8,14 0,26 h-16 q7,-13 0,-26Z', '#e4d6ee') + cols(124, 162, 21, 5.8) + l('M150,161 v22 M196,161 v22', C.ver, 1.8);
  const moth = (x, y, k, a) => at(x, y, k, a, p('M0,0 C-10,-11 -14,-2 -8,1 C-13,5 -5,9 0,2 C5,9 13,5 8,1 C14,-2 10,-11 0,0Z', '#e8d8b8', 1.5) + dots([[-6.6, -2.4], [6.6, -2.4]], 2.6, '#a8764a', 0.4) + l('M0,-2 V4', INK, 2.4) + l('M-.6,-2.4 q-1,-3 -3,-3.6 M.6,-2.4 q1,-3 3,-3.6', INK, 0.8));
  const pointL = limb([[68, 88], [86, 98], [108, 82]], 11, C.gold, sl) + palm(s, 109, 81, 1.15, -14, 'point', L, 1.4);
  const pointR = limb([[172, 88], [156, 104], [132, 92]], 11, C.teal, sr) + palm(s, 131, 91, 1.15, 194, 'point', R, 1.4);
  const horror = { eyes: 'wide', gaze: [0.3, 1], brow: 3, mouth: 'o' }, you = { eyes: 'open', gaze: [1, 0], brow: 2.6, mouth: 'grit' };
  const swap = (make) => [mv('off', 1.4, make({})), mv('on', 1.4, mv('off', 2, make(horror))), mv('on', 2, make(you))];
  const tug = (...k) => g('class="tug"', k), LET = 2;
  return [[scene, mv('off', 1.5, waiterHead({})), mv('on', 1.5, mv('off', 2.25, waiterHead({ gaze: [0, 1], brow: 1 }))), mv('on', 2.25, waiterHead({ eyes: 'shut', mouth: 'wry', brow: 0.6 })), tug(left, right, swap(uncleL), swap(uncleR)), table, food, mv('off', 1.3, cat(false)), mv('on', 1.3, cat(true)), catArm, hem, g('class="runr"', runR), g('class="runl"', runL),
    tug(mv('off', LET, chest)), mv('on', LET, chest), tug(mv('off', LET + 0.15, lift(false)), mv('on', LET + 0.15, lift(true))), g('class="sink"', g('class="fall"', fall), tug(bill)), tug(mv('off', LET, gripL, gripR)), mv('jab', LET, pointR), mv('jabl', LET, pointL),
    mv('pop', 2.2, moth(213, 41, 0.9, 14)), mv('on', 2.3, l('M217,57 q5,-3 0,-6 q-4,-2 -1,-4', '#fff', 1, 'stroke-dasharray="1.4 1.6"')), mv('on', 1.45, mv('off', 2, drop(76, 40, 1.3, 0), drop(166, 34, 1.3, 0)))],
    `.tug{animation:tug .95s .25s ease-in-out both}@keyframes tug{18%{transform:translateX(-7px)}42%{transform:translateX(7px)}62%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
    .fall{transform-origin:120px 98px;animation:fall .3s 1.15s ease-in both}@keyframes fall{0%{opacity:0;transform:scaleY(0)}4%{opacity:1}100%{transform:none}}
    .runl{transform-origin:142px 158px;animation:runs .4s 1.42s ease-out both}.runr{transform-origin:96px 170px;animation:runs .5s 1.55s ease-out both}@keyframes runs{0%{opacity:0;transform:scaleX(0)}3%{opacity:1}100%{transform:none}}
    .sink{animation:sink .22s 2s ease-in both}@keyframes sink{to{transform:translateY(10px)}}
    .jab{animation:jab .3s var(--d) both}@keyframes jab{0%{opacity:0;transform:translateX(16px)}2%{opacity:1}60%{transform:translateX(-6px)}100%{transform:none}}
    .jabl{animation:jabl .3s var(--d) both}@keyframes jabl{0%{opacity:0;transform:translateX(-16px)}2%{opacity:1}60%{transform:translateX(6px)}100%{transform:none}}`];
}
paint('faisalabad-susan-road', susan);
