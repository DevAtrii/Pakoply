// Blue Area: an office block with its front taken off, in the rain. One file goes in. Nobody is surprised by what comes out.
import { Art, C, INK, at, c, cloud, coarse, dark, dots, during, e, light, ln, mass, mix, motion, mv, n, p, person, poly, r, small, times, tufts } from '../kit-b.mjs';

const list = (count, f) => Array.from({ length: count }, (_, i) => f(i));

function picture(egg = false) {
  const a = new Art('islamabad-blue-area', 88);
  // --- rain, and the rest of the avenue behind it
  let sky = r(0, 0, 240, 140, a.fade([[0, '#33466e'], [0.6, '#6f8fb0'], [1, '#a8c4cc']]));
  const block = (x, y, w, col, k) => p(`M${x} ${y}h${w}V134h${-w}Z`, col, 1.2, '#2a3a5c') + ln(times(Math.floor((130 - y) / 8), (i) => `M${x + 2} ${y + 6 + i * 8}h${w - 4}`), 2.6, k, { 'stroke-dasharray': '3.4 2' });
  sky += block(-6, 28, 20, '#5a759c', '#b8d4e4') + block(10, 50, 18, '#4a6488', '#ffe9a0') + block(212, 36, 18, '#4a6488', '#b8d4e4') + block(226, 18, 20, '#5a759c', '#ffe9a0') + cloud(a, 14, 8, 0.9, '#55688f', '#26324f') + cloud(a, 226, 6, 0.9, '#55688f', '#26324f');
  const rain = (pts, o) => ln(times(pts.length, (i) => `M${n(pts[i][0])} ${n(pts[i][1])}l-2.4 8`), 1.3, '#dff2fb', { opacity: o });
  const drizzle = rain(list(46, (i) => (i % 2 ? [a.between(0, 32), a.between(0, 124)] : [a.between(210, 240), a.between(0, 124)])), 0.75);

  // --- the block: green marble outside, tube light inside
  let tower = a.solid('M26 -4H212V136H26Z', '#e9efe6', { w: 3, sh: '#a8b8b0', hi: '#fff', dy: 0, dx: -3 }) + p('M26 -4H33V136H26ZM205 -4H212V136H205Z', '#1f7a5a', 1.6) + ln('M28 6q3 8 0 18t2 22t-2 24t2 22M207 2q3 10 0 20t2 22t-2 24t2 20', 1, '#8fd4b0');
  const room = (x, y, w, h, wall, inner) => { const d = `M${x} ${y}H${x + w}V${y + h}H${x}Z`; return a.clip(d, p(d, wall) + p(`M${x} ${y + h - 4}H${x + w}V${y + h}H${x}Z`, dark(wall, 0.35)) + p(`M${x} ${y}h${w}l-4 5h${8 - w}Z`, light(wall, 0.5)) + inner) + p(d, null, 2); };
  const tube = (x, y) => ln(`M${x - 8} ${y}h16`, 2.6) + ln(`M${x - 7} ${y}h14`, 1.4, '#fff') + p(`M${x - 8} ${y}h16l6 22h-28Z`, '#fffbd0', 0, INK, { opacity: 0.28 });
  const desk = (x, y, w, col = '#a35a2a') => p(`M${x} ${y}h${w}v3h${-w}Z`, light(col, 0.3), 1.2) + p(`M${x + 1.5} ${y + 3}h${w - 3}v12h${3 - w}Z`, col, 1.2) + ln(`M${x + w * 0.62} ${y + 4}v8`, 0.7, dark(col, 0.5));
  const folder = (x, y, col, rot = 0) => at(x, y, 1, rot, p('M-6 0h12v2.6h-12Z', col, 0.8) + ln('M-5 1.3h3', 0.7, '#fff'));
  const worker = (x, y, o) => small(a, { x, y, s: 0.37, line: 1.25, feet: null, ...o });
  // top left: the big sahib, in a meeting with his eyelids
  const sahib = room(36, 5, 54, 30, '#8fd0c0', tube(66, 7.4) + p('M40 9h12v9h-12Z', '#fff', 1) + ln('M42 15l3 -3l2 2l3 -4', 0.9, C.red) + p('M71 9h15v6h-15Z', '#fff', 1.1) + ln('M73 13h11', 0.8, '#7a9ab0') + p('M73 15l1 3l1 -3ZM78 15l1 4l1 -4ZM82 15l1 3l1 -3Z', '#d8f4ff', 0.6) + p('M52 34V19q0 -4 4 -4h10q4 0 4 4V34Z', '#7a2a2a', 1.2) + worker(61, 41, { skin: C.skin[2], cloth: '#fff', vest: '#2a3f6a', belly: 1.4, hair: 'bald', stache: 'thick', eyes: 'shut', mouth: 'ooh', tilt: 16, headScale: 1.1 }) + desk(40, 27, 46, '#7a3a22') + [[74, 23.6], [81, 24.6]].map(([x, y]) => p(`M${x - 3} ${y + 3.6}v-7q3 -4 6 0v7Z`, INK, 0) + p(`M${x - 1.6} ${y + 2}v-5q1.6 -2 3.2 0v5Z`, '#8a5a34')).join('') + ln('M48 12.6q3 -2 0 -3M52 9.6q4 -3 0 -4', 0) + [[70, 15, 1.4], [74, 11, 2], [79, 20, 0]].map(([x, y, q]) => (q ? c(x, y, q, '#fff', 0.7) : '')).join(''));
  // top middle: a presentation about why it is late
  const meeting = room(93, 5, 54, 30, '#ffd98a', tube(120, 7.4) + p('M108 9h26v14h-26Z', '#fff', 1.2) + ln('M110 12l5 2l4 -1l4 5l4 -2l5 6', 1.4, C.red) + p('M131 19.6l2.4 3.4l-4 -.4Z', C.red) + worker(103, 42, { skin: C.skin[0], cloth: C.blue, hair: 'quiff', glasses: 'clear', eyes: 'open', mouth: 'flat', turn: 0.6 }) + worker(138, 42, { skin: C.skin[3], cloth: C.green, hair: 'curly', eyes: 'happy', mouth: 'grin', turn: -0.6 }) + desk(94, 28, 52) + e(120, 27.4, 9, 2, '#fff', 0.9) + p('M113 27l3.4 -5l3.4 5ZM118.6 27l3.4 -5.4l3.4 5.4Z', '#e0a040', 0.9));
  // top right: the only person working in this picture
  const busy = room(150, 5, 54, 30, '#ffc0d4', tube(177, 7.4) + p('M153 9h9v11h-9Z', '#8ec9f0', 1) + ln('M157.5 9v11M153 14h9', 0.7, '#fff') + p('M192 10h9v24h-9Z', '#7a8aa0', 1.1) + ln('M193 17h7M193 24h7M196 13.6h1.6M196 20.6h1.6M196 27.6h1.6', 0.8) + worker(177, 42, { skin: C.skin[2], cloth: C.pink, lady: 1, dupatta: C.gold, eyes: 'wide', mouth: 'shout', arms: { l: [-23, -72, 'fist'], r: [23, -72, 'fist'] } }) + [[167.4, 14], [186.6, 14]].map(([x, y], i) => at(x, y, 1, i ? 20 : -20, ln('M0 -4V4', 3.6) + ln('M0 -4V4', 1.8, C.red) + ln(`M0 4q${i ? 6 : -6} 5 0 11`, 0.7))).join('') + desk(152, 27, 40) + p('M156 27v-4h6v4Z', C.teal, 0.9) + p('M184 27l1 -7h6l-1 7Z', '#dfe5ea', 0.9));
  // middle left: somebody is in here
  const pile = (x, y, m, seed) => times(m, (i) => folder(x + ((i * 7 + seed) % 5) - 2, y - i * 2.7, [C.red, C.gold, C.blue, '#fff', C.green, C.pink][(i + seed) % 6], ((i * 5 + seed) % 7) - 3));
  const buried = room(36, 38, 54, 30, '#c8b0f0', tube(63, 40.4) + pile(43, 65, 8, 1) + pile(83, 65, 7, 3) + worker(63, 72, { skin: C.skin[1], cloth: '#fff', hair: 'curly', eyes: 'wide', mouth: 'flat', look: [0, -0.6] }) + pile(56, 65, 4, 2) + pile(70, 65, 5, 4) + pile(63, 66, 2, 5));
  // middle: rubber stamps, applied with feeling
  const stamper = room(93, 38, 54, 30, '#8fd4f4', tube(120, 40.4) + p('M96 42h10v10h-10Z', '#fff', 1) + c(101, 47, 3.4, null, 0.9, C.red) + ln('M101 45v2l1.6 1', 0.8) + small(a, { x: 120, y: 75, s: 0.38, line: 1.25, feet: null, skin: C.skin[3], cloth: '#ff8a2a', hat: 'topi', hatColor: C.red, stache: 'handlebar', eyes: 'narrow', mouth: 'grin', brow: 2, arms: { l: [-18, -34, 'fist'] } }) + desk(98, 60, 44));
  const stampArm = at(128, 53, 1, 0, ln('M0 0L6 -7', 6) + ln('M0 0L6 -7', 3.6, '#ff8a2a') + c(7, -8.4, 2.6, C.skin[3], 1) + p('M4 -12h7v2.6h-7ZM6 -16h3v4h-3Z', '#8a4a22', 0.9) + ln('M4 -9h7', 1.4, C.red));
  // middle right: the national team, in training
  const cricket = room(150, 38, 54, 30, '#a8e0a0', tube(177, 40.4) + ln('M200 55v10M202 55v10M198 55v10M197.4 55h5', 1.1) + small(a, { x: 189, y: 68, s: 0.27, line: 1.1, skin: C.skin[0], cloth: C.blue, legs: '#3a3f5a', hair: 'short', eyes: 'open', mouth: 'grin', turn: -0.7, arms: { l: [-18, -40, 'fist'], r: [-14, -42, 'fist'] } }) + at(181, 56, 1, 28, p('M-1.6 0h3.2v11h-3.2Z', C.pink, 0.9)) + small(a, { x: 162, y: 68, s: 0.27, line: 1.1, skin: C.skin[2], cloth: '#fff', legs: '#fff', hair: 'curly', eyes: 'happy', mouth: 'grin', turn: 0.7, lean: 8, arms: { l: [-16, -36, 'fist'], r: [22, -80, 'open'] } }) + p('M172 47l2 -1.6l2.4 1l.4 2.6l-2.4 1.2l-2.4 -1Z', '#fff', 0.8) + ln('M169.6 46l-3 -1.4M169 49h-3', 0.7));
  // ground floor: a lift with an opinion about capacity
  const lobby = room(36, 71, 168, 32, '#f0e0b8', p('M100 73h34v30h-34Z', '#7a8aa0', 1.4) + p('M104 76h26v27h-26Z', '#3a4560', 1) + small(a, { x: 112, y: 104, s: 0.27, line: 1.1, feet: null, skin: C.skin[4], cloth: C.red, hair: 'quiff', eyes: 'dizzy', mouth: 'flat', tilt: 12 }) + small(a, { x: 123, y: 106, s: 0.28, line: 1.1, feet: null, skin: C.skin[1], cloth: C.green, hair: 'bald', stache: 'thick', eyes: 'wide', mouth: 'flat', tilt: -10 }) + ln('M112 74.6h10', 1.4, C.gold) + p('M140 103l-1.6 -9h9l-1.6 9Z', C.red, 1.2) + ln('M143 94V84M143 90l-5 -6M143 90l5 -6M143 87l-3 -7M143 87l4 -6', 2.4, '#2f9a4a') + ln('M154 103V78M154 80h40M168 80v5M182 80v5', 1.2, '#8a98a8') + p('M160 86h16v9h-16Z', '#fff', 1.1) + ln('M163 89h10M163 92h7', 1, C.red));
  tower += p('M34 0H204V103H34Z', '#cfdcd0') + sahib + meeting + busy + buried + stamper + stampArm + cricket + lobby + p('M26 -6H212V2H26Z', '#1f7a5a', 2) + p('M30 103H208V108H30Z', '#1f7a5a', 1.8);

  // --- the wet street
  const street = p('M-2 124H242V182H-2Z', '#4a5a78', 2) + p('M-2 116H242V126H-2Z', '#b8c4c8', 1.6) + ln(times(12, (i) => `M${8 + i * 20} 116v9`), 0.7, '#7a8a98') + [[40, 150, 40], [120, 162, 60], [210, 146, 30]].map(([x, y, w]) => e(x, y, w, 7, '#6f8fb4', 1.2, '#2f3f60') + ln(`M${x - w * 0.5} ${y}q6 -2 12 0`, 1, '#dff2fb')).join('') + [[30, 134], [66, 146], [104, 138], [138, 152], [226, 134]].map(([x, y]) => ln(`M${x - 5} ${y}a5 2 0 1 1 10 0M${x - 3} ${y - 3}l-1.4 -3M${x + 3} ${y - 3}l1.4 -3`, 1, '#dff2fb')).join('');
  // --- the applicant, plastic bag on his head, file kept perfectly dry
  const chacha = person(a, { x: 55, y: 147, s: 0.94, line: 3, cloth: '#fff3da', legs: '#fff3da', vest: '#8a5a2a', skin: C.skin[0], hair: 'short', stache: 'handlebar', turn: 0.4, look: [1, -1], eyes: 'open', mouth: 'smile', brow: -3, ...(egg && { cls: 'bc', moods: [{ look: [1, -1.4], eyes: 'wide', mouth: 'ooh' }, { eyes: 'wide', mouth: 'sad', look: [1.2, 0.8], brow: -4 }] }), arms: { l: [-24, -44, 'fist'], r: [25, -70, 'fist'] } });
  const bag = at(56, 62.4, 0.82, -3, a.solid('M-19 6C-22 -14 -14 -22 -3 -21L-7 -33L0 -27L7 -33L4 -21C15 -22 22 -14 19 6Q10 1 0 3T-19 6Z', '#8fdce8', { w: 2.4, sh: '#4a9ab8', hi: '#e8fcff', dy: -3, dx: 3, inside: ln('M-10 -14Q-14 -6 -13 3M8 -16Q13 -8 12 2M-2 -20Q-1 -10 -3 2', 1, '#4a9ab8') + p('M-5 -10h10v7h-10Z', C.red, 0) }) + dots([[-20, -12], [18, -18], [-12, -25]], 2, '#fff'));
  const file = p('M-12 -14H6L10 -10V14H-12Z', C.pink, 2.6) + p('M6 -14V-10H10Z', '#ffd0e4', 1.2) + ln('M-12 1H10M-1 -14V14', 2, '#fff3da') + p('M-1 1q-5 -5 -6 0q2 3 6 0q5 -5 6 0q-2 3 -6 0Z', '#fff3da', 1) + ln('M-9 -9h5', 1.6, '#ffd0e4');
  // --- the pakora corner: the one department with same-day service
  const brolly = at(176, 112, 1, 5, ln('M0 14V-50', 4.4) + ln('M0 14V-50', 2, '#c98a45') + p('M-38 -36C-36 -58 36 -58 38 -36Q31 -42 25 -36Q19 -42 13 -36Q6 -42 0 -36Q-6 -42 -13 -36Q-19 -42 -25 -36Q-31 -42 -38 -36Z', C.gold, 2.8) + p('M-25 -36C-22 -48 -12 -53 0 -53C-7 -48 -12 -44 -13 -36Q-19 -42 -25 -36ZM0 -36V-53C7 -48 12 -44 13 -36Q6 -42 0 -36ZM25 -36C24 -46 14 -52 0 -53C20 -54 36 -48 38 -36Q31 -42 25 -36Z', '#1f63c8', 1.3) + c(0, -54, 2.2, C.red, 1.2) + ln('M-34 -46l-4 -5M-20 -53l-3 -6M20 -53l3 -6M34 -46l4 -5', 1.4, '#dff2fb'));
  const cook = person(a, { x: 188, y: 148, s: 0.88, line: 2.7, feet: null, belly: 1, cloth: '#2f9a6a', apron: '#fff3da', skin: C.skin[1], hat: 'cap', hatColor: C.red, stache: 'thick', turn: -0.4, eyes: 'happy', mouth: 'grin', ...(egg && { cls: 'bk', moods: [{ eyes: 'open', mouth: 'smile', look: [-1.2, -0.6], brow: -3 }] }), arms: { l: [-24, -36, 'fist'], r: [18, -34, 'fist'] } });
  const pakora = a.stamp(p(tufts([[-4, 2], [-5, -2], [-1, -4], [4, -3], [5, 1], [1, 4]], 2.6, 1.2), '#e8a02a', 1.1) + ln('M-2 -1l2 1M1 1.6l1.6 -1', 0.9, '#a85a12') + dots([[2, -1.6]], 1.2, '#5fae3a'));
  const stall = p('M132 124H222V182H132Z', '#c0432f', 2.6) + p('M128 119H226V126H128Z', '#e8a05c', 2.2) + ln(times(8, (i) => `M${140 + i * 11} 128V180`), 1.2, '#7a1f22') + e(150, 116, 17, 5, '#2a2630', 2.2) + p('M133 116Q136 127 150 127T167 116Q150 123 133 116Z', '#4a4650', 1.8) + e(150, 115.6, 13.4, 3.4, '#ffc23a', 1) + pakora(145, 114, 0.9, 0) + pakora(154, 115, 0.9, 80) + ln('M165 112L178 102', 2.4) + p('M196 119H224L220 123H200Z', '#dfe5ea', 1.4) + [[201, 117], [208, 117], [215, 117], [220, 117], [204, 112], [211, 112], [217, 112], [208, 107], [214, 107]].map(([x, y], i) => pakora(x, y, 1, i * 50)).join('') + ln('M143 107q-4 -5 0 -9t0 -9M151 105q-4 -5 0 -9t0 -9M159 107q-4 -5 0 -9', 2, '#fff', { opacity: 0.7 });
  const front = rain(list(34, () => [a.between(2, 238), a.between(60, 126)]).filter(([x, y]) => !(x > 34 && x < 98 && y < 104) && !(x > 142 && y > 58)), 0.7);
  return { a, sky, drizzle, tower, stampArm, street, chacha, bag, file, brolly, cook, stall, pakora, front };
}

const HOLD = [82, 67];

export function painting() {
  const q = picture();
  q.a.save(q.sky + q.drizzle + q.tower + q.street + q.brolly + q.cook + q.stall + at(...HOLD, 1, 8, q.file) + q.chacha + q.bag + q.front);
}

/** The joke: one file, two stamps, one fine cover drive, and a very short chain of custody. */
export function joke() {
  const q = picture(true), { a, file, pakora } = q, T = 2600;
  const [HX, HY] = HOLD, W = 0.52;
  const seal = (x, y, col, rot) => at(x, y, 1, rot, c(0, 0, 6, null, 1.8, col) + c(0, 0, 3.6, null, 0.8, col) + ln('M-2 0l1.6 1.8l2.8 -3.6', 1.4, col));
  const S1 = seal(-5, 7, '#1c8a4a', -12), S2 = seal(4, -3, '#d8201f', 16);
  const cone = at(HX + 1, HY + 2, 1, 6, p('M-17 -14Q0 -8 17 -14L3 26Q0 29 -3 26Z', C.pink, 3) + p('M8 -11L17 -14L3 26Q1 27 0 27Z', '#a8246a') + ln('M-13 -3L10 6', 2, '#fff3da') + at(-4, -3, 0.95, 0, seal(0, 0, '#1c8a4a', -12)) + at(4, 6, 0.85, 0, seal(0, 0, '#8f1010', 14)) + [[-11, -16], [-3, -15], [6, -15], [12, -18], [-7, -22], [2, -22], [9, -24], [-2, -28], [4, -30]].map(([x, y], i) => pakora(x, y, 1.15, i * 40)).join('') + ln('M-17 -14Q0 -8 17 -14', 2.6) + ln('M-8 -36q-3 -4 0 -8t0 -7M3 -38q-3 -4 0 -8t0 -7', 2, '#fff', { opacity: 0.9 }));
  const bang = (x, y) => at(x, y, 1, 0, p('M0 -13L3 -5L11 -8L6 0L13 6L4 6L2 14L-3 6L-12 8L-7 1L-13 -5L-4 -5Z', '#fff', 1.6) + p('M0 -7L2 -3L7 -4L3 0L7 4L2 3L0 8L-2 3L-7 4L-4 0L-7 -4L-2 -3Z', C.gold));
  const go = (x, y, rot, s = W, o = 1) => `opacity:${o};` + mv(x - HX, y - HY, rot, s);
  const tear = p('M61 74q3.6 6 0 9q-3.6 -3 0 -9Z', '#9fe0ff', 1.3);
  const css = motion(T, {
    bfile: { origin: [HX, HY], stops: [[0, go(HX, HY, 0, 1)], [180, go(HX, HY - 3, 0, 1)], [300, go(HX, HY + 3, 0, 1)], [540, go(118, 57, 82)], [760, go(118, 57, 82)], [930, go(180, 60, 200)], [1110, go(64, 26, 440)], [1270, go(64, 26, 440)], [1330, go(72, 22, 480)], [1430, go(104, 20, 560)], [1690, go(177, 106, 720, 0.8)], [1720, go(177, 106, 720, 0.8)], [1726, go(177, 106, 720, 0.8, 0)], [T, go(177, 106, 720, 0.8, 0)]] },
    bs1: { stops: during(660) }, bs2: { stops: during(1210) },
    barm: { origin: [128, 53], stops: [[0, mv()], [520, mv(0, 0, -30)], [600, mv(0, 0, -40)], [660, mv(-6, 6, -118)], [740, mv(-6, 6, -118)], [840, mv()], [T, mv()]] },
    bb1: { stops: during(660, 790) }, bb2: { stops: during(920, 1010) }, bb3: { stops: during(1210, 1310) }, bb4: { stops: during(1700, 1810) },
    bshake: { origin: [120, 100], stops: [[0, mv()], [650, mv()], [680, mv(0, 1.6)], [730, mv(0, -1)], [780, mv()], [1200, mv()], [1230, mv(0, 1.6)], [1280, mv(0, -1)], [1330, mv()], [T, mv()]] },
    bch: { stops: during(0, 360) }, bch1: { stops: during(360, 2080) }, bch2: { stops: during(2080) },
    btear: { stops: [[0, 'opacity:0'], [2180, 'opacity:0'], [2190, 'opacity:1;' + mv(0, -2)], [T, 'opacity:1;' + mv(0, 6)]] },
    bkh: { stops: during(0, 1690) }, bkh1: { stops: during(1690) },
    bcone: { origin: [HX, HY], stops: [[0, 'opacity:0;' + mv(94, 32, 0, 0.3)], [1740, 'opacity:0;' + mv(94, 32, 0, 0.3)], [1746, 'opacity:1;' + mv(94, 32, 0, 0.5)], [1850, 'opacity:1;' + mv(94, 26, -8, 1.15)], [1900, 'opacity:1;' + mv(92, 26, 0, 1)], [2060, 'opacity:1;' + mv(-2, -4, -6, 1.1)], [2140, 'opacity:1;' + mv()], [T, 'opacity:1;' + mv()]] },
  });
  const tower = q.tower.replace(q.stampArm, `<g class="barm">${q.stampArm}</g>`);
  a.joke(q.sky + q.drizzle + `<g class="bshake">${tower}</g>` + q.street + q.brolly + q.cook + q.stall + `<g class="bb1">${bang(112, 52)}</g><g class="bb2">${bang(182, 56)}</g><g class="bb3">${bang(66, 22)}</g>` +
    `<g class="bfile">${at(HX, HY, 1, 8, file + `<g class="bs1">${S1}</g><g class="bs2">${S2}</g>`)}</g><g class="bb4">${bang(177, 104)}</g>` + q.chacha + q.bag + `<g class="btear">${tear}</g><g class="bcone">${cone}</g>` + q.front, css);
}
